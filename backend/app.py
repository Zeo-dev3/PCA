from flask import Flask, request, jsonify, send_file
import numpy as np
from PIL import Image
import io
from pca_utils import apply_pca  # fungsi PCA kamu disini
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/pca", methods=["POST"])
def pca_endpoint():
    if "image" not in request.files:
        return jsonify({"error": "File 'image' tidak ditemukan"}), 400
    
    # menerima gambar dari request body
    image_file = request.files["image"]
    img = Image.open(image_file).convert("RGB")
    
    # menjalankan proses PCA dengan function yang ada di pca_utils
    try:
        reconstructed_img = apply_pca(img, n_components=50)  # jumlah komponen bisa diatur
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
    # simpan gambar
    img_io = io.BytesIO()
    reconstructed_img.save(img_io, "PNG")
    img_io.seek(0)
    
    # ngirim gambar sebagai response dari request client
    return send_file(img_io, mimetype="image/png")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
