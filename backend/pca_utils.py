import numpy as np
from PIL import Image

def apply_pca(img: Image.Image, n_components: int = 50):
    # Konversi ke numpy array float
    img_array = np.array(img, dtype=np.float64)
    
    # Jika berwarna, proses tiap channel (R, G, B)
    if len(img_array.shape) == 3:
        channels = []
        for i in range(3):
            channel = img_array[:, :, i]
            mean_vector = np.mean(channel, axis=0)
            data_std = channel - mean_vector

            # Matriks kovarians
            cov_matrix = np.cov(data_std, rowvar=False)

            # Nilai dan vektor eigen
            eig_vals, eig_vecs = np.linalg.eig(cov_matrix)

            # sorting
            sorted_indices = np.argsort(eig_vals)[::-1]
            eig_vecs = eig_vecs[:, sorted_indices]
            eig_vecs = np.real(eig_vecs)  # hilangkan imajiner

            # Ambil n komponen utama
            eig_vecs_reduced = eig_vecs[:, :n_components]

            # Proyeksi dan rekonstruksi
            projected = np.dot(data_std, eig_vecs_reduced)
            reconstructed = np.dot(projected, eig_vecs_reduced.T) + mean_vector

            # Simpan hasil channel
            channels.append(np.clip(reconstructed, 0, 255))
        
        reconstructed_rgb = np.stack(channels, axis=2)
    else:
        # Blok perintah jika gambarnya grayscale
        mean_vector = np.mean(img_array, axis=0)
        data_std = img_array - mean_vector
        cov_matrix = np.cov(data_std, rowvar=False)
        eig_vals, eig_vecs = np.linalg.eig(cov_matrix)
        sorted_indices = np.argsort(eig_vals)[::-1]
        eig_vecs = eig_vecs[:, sorted_indices]
        eig_vecs_reduced = eig_vecs[:, :n_components]
        projected = np.dot(data_std, eig_vecs_reduced)
        reconstructed_rgb = np.dot(projected, eig_vecs_reduced.T) + mean_vector
    
    reconstructed_rgb = np.clip(np.real(reconstructed_rgb), 0, 255).astype(np.uint8)
    return Image.fromarray(reconstructed_rgb)
