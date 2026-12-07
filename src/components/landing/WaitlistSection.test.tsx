import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { WaitlistSection } from "@/components/landing/WaitlistSection"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("WaitlistSection", () => {
  it("rejects an email without an @, then saves a valid host signup", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 201 }))
    vi.stubGlobal("fetch", fetchMock)
    render(<WaitlistSection audience="business" />)

    const email = screen.getByLabelText("Email")
    const submit = screen.getByRole("button", { name: "Join the host waitlist" })

    fireEvent.change(email, { target: { value: "ada.example.com" } })
    fireEvent.click(submit)
    expect(screen.getByRole("alert").textContent).toBe("Add an email with an @ so we can reach you.")
    expect(fetchMock).not.toHaveBeenCalled()

    fireEvent.change(email, { target: { value: " ada@example.com " } })
    fireEvent.click(screen.getByRole("button", { name: "Parties" }))
    fireEvent.click(submit)

    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("You're on the list."))
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe("/api/waitlist")
    expect(JSON.parse(init.body as string)).toEqual({
      email: "ada@example.com",
      city: "Lagos",
      audience: "business",
      kinds: ["Markets", "Parties"],
      company: "",
    })
  })
})
