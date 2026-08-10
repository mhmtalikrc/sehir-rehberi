import { render, waitFor } from '@testing-library/react-native';

import { HavaDurumu } from './hava-durumu';

describe('HavaDurumu', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('veri gelene kadar yükleniyor metnini gösterir', async () => {
    // Arrange: hiç resolve olmayan bir promise -> component sürekli yükleniyor durumunda kalır
    (global.fetch as jest.Mock).mockReturnValueOnce(new Promise(() => {}));

    // Act
    const { getByTestId } = await render(<HavaDurumu />);

    // Assert
    expect(getByTestId('yukleniyor-metni')).toBeTruthy();
  });

  it('API çağrısı başarılı olduğunda hava durumu verisini gösterir', async () => {
    // Arrange
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ sicaklik: 32, durum: 'Güneşli' }),
    });

    // Act
    const { findByText, getByText, queryByTestId } = await render(<HavaDurumu />);

    // Assert
    const sicaklikMetni = await findByText('32°C');
    expect(sicaklikMetni).toBeTruthy();
    expect(getByText('Güneşli')).toBeTruthy();
    expect(queryByTestId('yukleniyor-metni')).toBeNull();
  });

  it('API çağrısı hata verdiğinde hata mesajı gösterir', async () => {
    // Arrange
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Ağ hatası'));

    // Act
    const { findByText } = await render(<HavaDurumu />);

    // Assert
    const hataMetni = await findByText('Hava durumu alınamadı.');
    expect(hataMetni).toBeTruthy();
  });
});