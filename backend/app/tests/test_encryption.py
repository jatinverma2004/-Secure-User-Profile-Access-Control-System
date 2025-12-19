from app.security.encryption import encrypt_data, decrypt_data

def test_encrypt_decrypt():
    original = "1234-5678-9012"
    encrypted = encrypt_data(original)

    assert encrypted != original

    decrypted = decrypt_data(encrypted)
    assert decrypted == original
