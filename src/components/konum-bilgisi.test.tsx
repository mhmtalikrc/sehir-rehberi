import { fireEvent, render, waitFor } from "@testing-library/react-native";

import { KonumBilgisi } from "./konum-bilgisi";

jest.mock("expo-location", () => ({
  requestForegroundPermissionsAsync: jest
    .fn()
    .mockResolvedValue({ status: "granted" }),
  getCurrentPositionAsync: jest.fn().mockResolvedValue({
    coords: { latitude: 37.85, longitude: 29.25 },
  }),
}));

describe("KonumBilgisi", () => {
  it("butona basılınca koordinat metni ekrana gelir", async () => {
    // Arrange
    const { queryByText, getByText, findByText } = await render(
      <KonumBilgisi />,
    );

    expect(queryByText(/°,/)).toBeNull();

    // Act
    await waitFor(() => {
      fireEvent.press(getByText("📍 Konumumu Bul"));
    });

    // Assert
    const koordinatMetni = await findByText("37.85000°, 29.25000°");
    expect(koordinatMetni).toBeTruthy();
  });
});
