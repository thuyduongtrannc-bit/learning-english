# Sentence Flow - English Trainer

Web app tĩnh để luyện đặt câu tiếng Anh theo level A1-C2, có sắp xếp câu, điền câu, dịch Việt-Anh/Anh-Việt, phản xạ nhanh và lưu tiến độ bằng `localStorage`.

## Mở local

Mở trực tiếp file:

```text
C:\Users\duong.tran\Documents\Codex-Project\english-sentence-trainer-web\index.html
```

Hoặc chạy static server trong thư mục này:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Sau đó mở:

```text
http://127.0.0.1:8765/
```

## Deploy GitHub Pages

1. Tạo một GitHub repository mới.
2. Upload toàn bộ file trong folder `english-sentence-trainer-web` lên repository đó.
3. Vào **Settings** -> **Pages**.
4. Chọn **Source: Deploy from a branch**.
5. Chọn branch `main`, folder `/root`, rồi **Save**.

Sau vài phút GitHub sẽ tạo URL public.

## Deploy Netlify/Vercel

- Netlify: kéo thả folder `english-sentence-trainer-web` vào **Deploy manually**.
- Vercel: tạo project mới, Framework preset chọn **Other**, Build command để trống, Output directory là `.`.

## Files

- `index.html`: khung UI.
- `styles.css`: giao diện responsive.
- `data.js`: dữ liệu bài học A1-C2.
- `app.js`: logic quiz, chấm điểm, đọc câu và lưu tiến độ.
- `.nojekyll`: giúp GitHub Pages phục vụ file tĩnh trực tiếp.
