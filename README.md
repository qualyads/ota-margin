# OTA Margin

**[Direct vs OTA · Excel](./Direct-vs-OTA.xlsx)** — Compare 49 combinations of commission and discount for a completed stay. Change the room price and payment fee to see how much remains for direct acquisition. Thai and English tabs use independent examples.

[ตารางจองตรงเทียบ OTA](./Direct-vs-OTA.xlsx) เปลี่ยนราคากับค่ารับชำระเพื่อดูงบหาลูกค้าที่เหลือ 49 กรณี แผ่นไทยและอังกฤษแก้แยกกันได้

| Free hotel tools | ภาษาไทย | English |
| --- | --- | --- |
| OTA discounts | [ซ้อนโปร](https://qualyads.github.io/ota-margin/) | [Stacked offers](https://qualyads.github.io/ota-margin/#en) |
| Revenue | [คำนวณรายได้ต่อห้อง](https://qualyads.github.io/ota-margin/revpar.html) | [RevPAR, ADR and occupancy](https://qualyads.github.io/ota-margin/revpar-en.html) |
| Marketing | [ต้นทุนจองตรง](https://qualyads.github.io/ota-margin/direct.html) | [Direct vs OTA cost](https://qualyads.github.io/ota-margin/direct-en.html) |
| Front desk | [ตรวจห้องก่อนรับจอง](https://qualyads.github.io/ota-margin/inventory.html) | [Rooms available tonight](https://qualyads.github.io/ota-margin/inventory-en.html) |

เครื่องคิดเงินเหลือต่อห้องสำหรับโรงแรมที่ใช้โปรโมชันซ้อนกัน เปรียบเทียบวิธีลดทีละขั้นกับวิธีบวกส่วนลด และคำนวณย้อนกลับจากเงินที่อยากให้เหลือต่อคืน

เปิด `index.html` ในโฟลเดอร์ที่แตกไฟล์แล้ว หรือ [ดาวน์โหลดไฟล์ Excel สองภาษา](./OTA-Margin.xlsx) เพื่อเทียบสามกรณีในหน้าเดียว ใส่ 10 เมื่อหมายถึง 10% ช่องสีเหลืองแก้ได้ทุกช่อง

| ราคาตั้งต้น 1,500 บาท | ราคาหลังลด | ค่าคอม 15% | หักต้นทุน 350 บาทแล้วเหลือ | ราคาตั้งต้นเพื่อเหลือ 800 บาท |
| --- | ---: | ---: | ---: | ---: |
| ไม่มีโปร | 1,500 | 225 | 925 | 1,353 |
| ลด 10% แล้วลดอีก 10% | 1,215 | 182.25 | 682.75 | 1,671 |
| รวม 10% + 10% ก่อนลด | 1,200 | 180 | 670 | 1,692 |

สมมติว่าที่พักออกส่วนลดทั้งสองเองและค่าคอมคิดจากราคาหลังลด ตรวจวิธีคิดกับสัญญาจริงเสมอ เงินเหลือยังไม่รวมต้นทุนคงที่ ภาษี และค่าธรรมเนียมอื่น

ถ้าต้องเลือกระหว่างหลาย OTA ที่คิดค่าคอมต่างกัน ใช้ [เครื่องมือของ Prime Host Partners สำหรับเทียบเงินสุทธิ 4 ช่องทาง](https://primehostpartners.com/tools/net-rate) ประกอบได้

## English

Calculate contribution per room night after two property-funded promotions, commission and variable cost. Open `index.html#en` in a browser or use the English tab in the workbook. No sign-in, tracking or external scripts. The calculator runs offline. A hosting provider may log page requests.

- Sequential price factor = (1 − first discount) × (1 − second discount).
- Additive price factor = 1 − first discount − second discount.
- Contribution = starting rate × price factor × (1 − commission) − variable cost.
- Minimum starting rate = (target + variable cost) ÷ [price factor × (1 − commission)], rounded up to whole THB.

These formulas use fractional rates. Enter percentage points in both interfaces. Taxes, fixed overheads and other fees are excluded. Contract rules and intermediate rounding can change actual settlements.

For comparisons across OTAs use the [Prime Host Partners net rate calculator](https://primehostpartners.com/en/tools/net-rate).

Run `node test.cjs` to verify the examples, input validation and minimum-rate calculations. No packages are required.
