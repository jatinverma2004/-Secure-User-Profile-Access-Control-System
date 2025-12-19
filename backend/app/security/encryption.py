import base64
import os
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.backends import default_backend

# 32 bytes = AES-256
SECRET_KEY = os.environ.get("AES_SECRET_KEY", os.urandom(32))

def encrypt_data(plain_text: str) -> str:
    iv = os.urandom(16)
    cipher = Cipher(
        algorithms.AES(SECRET_KEY),
        modes.CFB(iv),
        backend=default_backend()
    )
    encryptor = cipher.encryptor()
    encrypted = encryptor.update(plain_text.encode()) + encryptor.finalize()
    return base64.b64encode(iv + encrypted).decode()

def decrypt_data(cipher_text: str) -> str:
    raw = base64.b64decode(cipher_text.encode())
    iv = raw[:16]
    encrypted_data = raw[16:]

    cipher = Cipher(
        algorithms.AES(SECRET_KEY),
        modes.CFB(iv),
        backend=default_backend()
    )
    decryptor = cipher.decryptor()
    decrypted = decryptor.update(encrypted_data) + decryptor.finalize()
    return decrypted.decode()
