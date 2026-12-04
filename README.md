# SHOPIT

แอปซื้อขายออนไลน์ที่สร้างด้วย React Native และ Expo มีหน้าสำหรับผู้ซื้อและผู้ขาย เช่น เลือกดูสินค้า สั่งซื้อ จัดการคำสั่งซื้อ โปรไฟล์ ที่อยู่ และร้านค้า

## เทคโนโลยี

- React Native 0.81 และ React 19
- Expo SDK 54
- React Navigation
- JSON Server สำหรับ REST API จำลอง โดยใช้ข้อมูลจาก `db.json`

## สิ่งที่ต้องติดตั้ง

- Node.js และ npm
- Expo Go บนมือถือ หรือ Android Emulator สำหรับทดลองแอป

## เริ่มต้นใช้งาน

เปิด Terminal ที่โฟลเดอร์โปรเจกต์ แล้วติดตั้ง dependencies:

```bash
npm install
```

### 1. เปิด API จำลอง

เปิด Terminal หน้าต่างแรก แล้วรัน:

```bash
npx json-server db.json --host 0.0.0.0 --port 3000
```

ปล่อยหน้าต่างนี้ให้ทำงานต่อไป JSON Server จะให้บริการข้อมูลจาก `db.json` ที่พอร์ต `3000` เช่น `/products`, `/shops`, `/orders`, `/users` และ `/addresses`

### 2. เปิดแอป

เปิด Terminal หน้าต่างที่สอง ที่โฟลเดอร์โปรเจกต์ แล้วรัน:

```bash
npm start
```

จากนั้นเลือกวิธีเปิดแอป:

- กด `a` เพื่อเปิด Android Emulator
- กด `w` เพื่อเปิดแอปบนเว็บ
- สแกน QR code ด้วย Expo Go เพื่อเปิดบนมือถือ

หากใช้มือถือจริง ให้มือถือกับคอมพิวเตอร์เชื่อมต่อ Wi-Fi เครือข่ายเดียวกัน และปล่อย JSON Server ให้ทำงานอยู่ แอปจะหา host ของ API จาก Expo โดยอัตโนมัติ ส่วน Android Emulator จะเชื่อมไปยัง API ผ่าน `10.0.2.2`

## โครงสร้างโปรเจกต์

```text
api/          ตัวเชื่อมต่อ REST API
assets/       รูปภาพและทรัพยากรของแอป
components/   คอมโพเนนต์ที่ใช้ซ้ำ
context/      React Context สำหรับสถานะผู้ใช้
navigation/   การตั้งค่าหน้าจอและเมนู
screens/      หน้าจอผู้ซื้อ ผู้ขาย และบัญชีผู้ใช้
styles/       รูปแบบและสไตล์ที่ใช้ร่วมกัน
db.json       ข้อมูลตัวอย่างสำหรับ JSON Server
```

## หมายเหตุ

`db.json` และ JSON Server ใช้สำหรับพัฒนาและสาธิตในเครื่อง ข้อมูลบัญชีและคำสั่งซื้อในไฟล์นี้เป็นข้อมูลตัวอย่าง อย่าใส่ข้อมูลจริงหรือใช้ JSON Server เป็น backend สำหรับ production
