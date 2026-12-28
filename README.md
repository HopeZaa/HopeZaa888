# HopeZaa ADS

แฟ้มผลงานและโครงการของ [Sirawich Roopngam (HopeZaa)](https://github.com/HopeZaa) ในรูปแบบเว็บพอร์ทัลโฆษณา ใช้ HTML, CSS และ JavaScript พร้อมแบนเนอร์ GIF 9 ไฟล์และฟอนต์ Kanit ที่เปิดใช้ในเครื่องได้

## เปิดเว็บในเครื่อง

จากโฟลเดอร์นี้ รันคำสั่งต่อไปนี้ด้วย Python 3 แล้วเปิด [http://127.0.0.1:4173](http://127.0.0.1:4173)

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory public
```

เปิด `public/index.html` จาก Finder ได้เช่นกัน

## ไฟล์พร้อมโฮสต์

`public/` เป็นชุดไฟล์เว็บพร้อมใช้งาน นำเนื้อหาทั้งหมดในโฟลเดอร์นี้ไปวางบน static hosting โดยให้ `index.html` อยู่ที่รากของเว็บไซต์

## แก้แบนเนอร์และพื้นที่โฆษณา

- ไฟล์ GIF อยู่ใน `public/assets/banners/animated/` แต่ละภาพวนสลับระหว่างแบนเนอร์ต้นฉบับกับภาพวาดเฟรมใหม่ ภาพนิ่งต้นฉบับอยู่ใน `public/assets/banners/` และจะใช้เมื่อเปิดการลดการเคลื่อนไหวหรือกด `Pause banners`
- แก้ปลายทางที่ `href` ของ `<a class="banner">` ใน `public/index.html` แต่ละลิงก์เปิดในแท็บใหม่
- เพิ่มรูปจริงใน `.ad__space` ใน `public/index.html` โดยใส่ `alt` ให้รูปและนำ `aria-hidden` ออกจากช่องนั้น อัตราส่วนอยู่ที่ `--ad-ratio` ใน `public/assets/styles.css`
- โฆษณาลอยมีแถบซ้าย–ขวา (120×360) และแถบกลางขอบล่างหนึ่งแถบ (600×90) จอแคบจะแสดงเฉพาะแถบล่าง ปุ่ม × ปิดแต่ละช่องแยกกันและแสดงใหม่เมื่อโหลดหน้า

## ผู้ดูแลโปรเจกต์

<a href="https://github.com/HopeZaa"><img src="https://avatars.githubusercontent.com/u/123790678?s=64&amp;v=4" width="32" height="32" alt=""> @HopeZaa</a>
