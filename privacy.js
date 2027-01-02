// The privacy page (#/privacy), in English and Thai. hub.js shows it; the link is at the bottom of the home page and of the side menu.
// Keep it true: change it, and its date, when the site or an app starts to collect, store or send something else.
// The periods for Google Analytics are the ones set there (Admin, Data retention). Both languages need the same parts and lines.
MED.privacy = {
  date: '2027-01-02',
  en: {
    title: 'Privacy',
    short: ['There are no accounts and no ads.',
      'What you type in the apps stays on your device, except when you search other websites from an app.',
      'If you allow it, Google Analytics counts visits and which apps are opened. It uses cookies.',
      'Please do not enter patient names or hospital numbers.'],
    parts: [
      ['Visit counts and cookies', [
        '<p>MED Library asks first. If you choose “Allow”, it uses Google Analytics to see which apps are used and what to improve. If not, Google Analytics is not loaded. It records:</p>',
        '<ul><li>the pages and apps you open, when and for how long</li><li>scrolling, links to other sites and file downloads</li><li>apps you add to or remove from favourites, or install</li><li>your browser, type of device, screen size and language</li><li>whether you use the installed app or the browser</li><li>the website or link you came from</li><li>your approximate location, such as city and country. Google works it out from your IP address and says it does not keep that address</li></ul>',
        '<p>It does not record what you type in the search box or in an app. An app opened by itself, without the MED Library bar at the top, has no visit counting.</p>',
        '<p><b>Cookies:</b> <code>_ga</code> and <code>_ga_CQC2E2FCGH</code> hold a random number that recognises your browser, for up to 2 years. They do not hold your name.</p>',
        '<p><b>Kept for:</b> each recorded action, 2 months. Data linked to the random number, 14 months after your last visit. Totals without that number may be kept longer.</p>',
        '<p><b>To turn it off:</b> use the button at the top of this page. It stops the counting and deletes these cookies on this device. The apps work the same. Visits already counted stay for the periods above.</p>',
        '<p><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data from sites that use its services</a></p>']],
      ['What stays on your device', [
        '<p>Your browser keeps these. They are not sent to MED Library:</p>',
        '<ul><li>your answer about visit counting, language, dark mode, favourites, recent apps, topics you closed on the home page and your last 5 searches</li><li>copies of the apps, so they open offline</li><li>settings and saved items in each app</li></ul>',
        '<p>Some apps also keep what you enter, so it is still there next time:</p>',
        '<ul><li><b>DILI Checker:</b> the whole case, including the case or patient ID. “Clear case” removes it.</li><li><b>OSA Guide:</b> the answers and measurements. “New patient” removes them.</li><li><b>Genogram Maker:</b> the drawing, until you close the tab. If you turn on “Recover unsaved work”, a copy stays on the device until you save the drawing, or until the app is opened after 7 days.</li></ul>',
        '<p>On a shared computer, clear the case before you leave. To remove everything, clear the data for this site in your browser.</p>']],
      ['Other services', [
        '<p>These receive your IP address and basic browser details when your browser loads something from them:</p>',
        '<ul><li><b>GitHub Pages</b> hosts the site. It logs IP addresses for security.</li><li><b>Google Fonts</b> supplies the lettering.</li><li><b>YouTube</b> supplies the video pictures on the home page.</li></ul>',
        '<p><b>Genes Finder:</b> if you tap “Search Live”, your search words go to MyGene.info and the US National Library of Medicine. In any app, a link that searches another website takes the search word with it.</p>',
        '<p>These services may handle data outside Thailand, including in the United States. Their own privacy policies apply.</p>']],
      ['Feedback and donations', [
        '<p><b>Feedback</b> opens a Google Form. It sends what you write and the app’s name. Your name and email are optional. Only the developer can open the answers, and uses them to improve the apps and to reply. They have no set deletion date, but you can ask for yours to be deleted.</p>',
        '<p><b>Donations</b> happen in your own banking app. This site does not see or record them.</p>']],
      ['Your rights and contact', [
        '<p>Under Thailand’s Personal Data Protection Act (PDPA) you can ask to see, correct or delete your data, or to receive a copy. You can also object to its use, ask for its use to be limited, withdraw consent, and complain to the Office of the Personal Data Protection Committee (PDPC).</p>',
        '<p>Visit counts carry no name, so they usually cannot be matched to you. Deleting the cookies ends the link to your browser.</p>',
        '<p><b>Responsible for this site:</b> Warodom Phaenthong, M.D. (Mark_Antonee). Write through the <a href="https://forms.gle/ZMWtPk3WEjFvbkfj6" target="_blank" rel="noopener">feedback form</a>, with your email for a reply, or the <a href="https://www.facebook.com/profile.php?id=61595802609997" target="_blank" rel="noopener">Facebook page</a>.</p>']]
    ]
  },
  th: {
    title: 'ความเป็นส่วนตัว',
    short: ['ไม่ต้องสมัครสมาชิก และไม่มีโฆษณา',
      'ข้อมูลที่คุณพิมพ์ในแอปจะอยู่ในเครื่องของคุณ ยกเว้นเมื่อคุณค้นหาเว็บไซต์อื่นจากในแอป',
      'หากคุณอนุญาต Google Analytics จะนับการเข้าชมและแอปที่เปิด โดยใช้คุกกี้',
      'โปรดอย่ากรอกชื่อผู้ป่วยหรือเลขประจำตัวผู้ป่วย (HN)'],
    parts: [
      ['การนับการเข้าชมและคุกกี้', [
        '<p>MED Library จะถามคุณก่อน หากคุณเลือก “อนุญาต” จึงจะใช้ Google Analytics เพื่อดูว่ามีการใช้แอปใดบ้างและควรปรับปรุงอะไร หากไม่อนุญาต จะไม่โหลด Google Analytics ข้อมูลที่บันทึกมีดังนี้:</p>',
        '<ul><li>หน้าและแอปที่คุณเปิด เวลาที่เปิด และระยะเวลาที่ใช้</li><li>การเลื่อนหน้าจอ ลิงก์ไปเว็บไซต์อื่น และการดาวน์โหลดไฟล์</li><li>แอปที่คุณเพิ่มหรือนำออกจากรายการโปรด หรือติดตั้ง</li><li>เบราว์เซอร์ ประเภทอุปกรณ์ ขนาดหน้าจอ และภาษา</li><li>คุณใช้แอปที่ติดตั้งไว้หรือใช้ผ่านเบราว์เซอร์</li><li>เว็บไซต์หรือลิงก์ที่พาคุณมา</li><li>ตำแหน่งโดยประมาณ เช่น เมืองและประเทศ ซึ่ง Google ประเมินจาก IP address และแจ้งว่าไม่ได้เก็บ IP address นั้นไว้</li></ul>',
        '<p>ไม่มีการบันทึกสิ่งที่คุณพิมพ์ในช่องค้นหาหรือในแอป แอปที่เปิดเดี่ยว ๆ โดยไม่มีแถบ MED Library ด้านบน จะไม่มีการนับการเข้าชม</p>',
        '<p><b>คุกกี้:</b> <code>_ga</code> และ <code>_ga_CQC2E2FCGH</code> เก็บตัวเลขสุ่มที่ใช้จดจำเบราว์เซอร์ของคุณ นานไม่เกิน 2 ปี และไม่มีชื่อของคุณ</p>',
        '<p><b>ระยะเวลาที่เก็บ:</b> การใช้งานแต่ละรายการ 2 เดือน ข้อมูลที่ผูกกับตัวเลขสุ่ม 14 เดือนนับจากการเข้าชมครั้งล่าสุด ส่วนยอดรวมที่ไม่มีตัวเลขนี้อาจเก็บไว้นานกว่า</p>',
        '<p><b>หากไม่ต้องการให้นับ:</b> ใช้ปุ่มด้านบนของหน้านี้ ระบบจะหยุดนับและลบคุกกี้เหล่านี้ในเครื่องนี้ แอปยังใช้งานได้เหมือนเดิม ส่วนการเข้าชมที่นับไปแล้วจะเก็บไว้ตามระยะเวลาข้างต้น</p>',
        '<p><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">Google ใช้ข้อมูลจากเว็บไซต์ที่ใช้บริการของ Google อย่างไร</a></p>']],
      ['ข้อมูลที่อยู่ในเครื่องของคุณ', [
        '<p>เบราว์เซอร์ของคุณเก็บข้อมูลต่อไปนี้ไว้ โดยไม่ส่งมาที่ MED Library:</p>',
        '<ul><li>คำตอบเรื่องการนับการเข้าชม ภาษา โหมดมืด รายการโปรด แอปที่เปิดล่าสุด หมวดที่ปิดไว้ในหน้าแรก และคำค้นหา 5 รายการล่าสุด</li><li>สำเนาของแอป เพื่อให้เปิดแบบออฟไลน์ได้</li><li>การตั้งค่าและรายการที่บันทึกไว้ในแต่ละแอป</li></ul>',
        '<p>บางแอปเก็บข้อมูลที่คุณกรอกไว้ด้วย เพื่อให้ใช้ต่อได้ในครั้งถัดไป:</p>',
        '<ul><li><b>DILI Checker:</b> ข้อมูลทั้งเคส รวมถึงรหัสเคสหรือรหัสผู้ป่วย กด “Clear case” เพื่อลบ</li><li><b>OSA Guide:</b> คำตอบและค่าที่วัดได้ กด “ผู้ป่วยใหม่” เพื่อลบ</li><li><b>Genogram Maker:</b> แผนผังจะอยู่จนกว่าคุณจะปิดแท็บ หากเปิด “กู้คืนงานที่ยังไม่บันทึก” สำเนาจะอยู่ในเครื่องจนกว่าคุณจะบันทึกแผนผังลงไฟล์ หรือจนกว่าจะเปิดแอปอีกครั้งหลังครบ 7 วัน</li></ul>',
        '<p>หากใช้คอมพิวเตอร์ร่วมกับผู้อื่น โปรดล้างข้อมูลเคสก่อนออก หากต้องการลบทั้งหมด ให้ล้างข้อมูลของเว็บไซต์นี้ในเบราว์เซอร์</p>']],
      ['บริการอื่นที่เกี่ยวข้อง', [
        '<p>บริการเหล่านี้ได้รับ IP address และข้อมูลพื้นฐานของเบราว์เซอร์ เมื่อเบราว์เซอร์ของคุณโหลดข้อมูลจากบริการนั้น:</p>',
        '<ul><li><b>GitHub Pages</b> ให้บริการพื้นที่เว็บไซต์ และบันทึก IP address เพื่อความปลอดภัย</li><li><b>Google Fonts</b> ให้บริการแบบอักษร</li><li><b>YouTube</b> ให้บริการภาพตัวอย่างวิดีโอในหน้าแรก</li></ul>',
        '<p><b>Genes Finder:</b> หากคุณกดปุ่ม “ค้นหาออนไลน์” คำค้นหาจะถูกส่งไปที่ MyGene.info และหอสมุดแพทย์แห่งชาติสหรัฐอเมริกา (US National Library of Medicine) ในทุกแอป ลิงก์ที่ค้นหาเว็บไซต์อื่นจะส่งคำค้นหาไปด้วย</p>',
        '<p>บริการเหล่านี้อาจประมวลผลข้อมูลนอกประเทศไทย รวมถึงในสหรัฐอเมริกา และเป็นไปตามนโยบายความเป็นส่วนตัวของแต่ละบริการ</p>']],
      ['ข้อเสนอแนะและการสนับสนุน', [
        '<p><b>ข้อเสนอแนะ</b> เปิดเป็น Google Form ซึ่งจะส่งข้อความที่คุณเขียนและชื่อแอป ส่วนชื่อและอีเมลจะกรอกหรือไม่ก็ได้ มีเพียงผู้พัฒนาเท่านั้นที่เปิดดูคำตอบได้ และใช้เพื่อปรับปรุงแอปและตอบกลับ ไม่ได้กำหนดวันลบไว้ แต่คุณขอให้ลบข้อมูลของคุณได้</p>',
        '<p><b>การสนับสนุน</b> ทำผ่านแอปธนาคารของคุณเอง เว็บไซต์นี้ไม่เห็นและไม่บันทึกข้อมูลการโอน</p>']],
      ['สิทธิของคุณและการติดต่อ', [
        '<p>ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) คุณขอดู แก้ไข ลบ หรือขอรับสำเนาข้อมูลของคุณได้ รวมถึงคัดค้านการใช้ ขอให้จำกัดการใช้ ถอนความยินยอม และร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) ได้</p>',
        '<p>ข้อมูลการนับการเข้าชมไม่มีชื่อ จึงมักระบุไม่ได้ว่าเป็นของคุณ การลบคุกกี้จะตัดการเชื่อมโยงกับเบราว์เซอร์ของคุณ</p>',
        '<p><b>ผู้รับผิดชอบเว็บไซต์:</b> Warodom Phaenthong, M.D. (Mark_Antonee) ติดต่อได้ทาง<a href="https://forms.gle/ZMWtPk3WEjFvbkfj6" target="_blank" rel="noopener">แบบฟอร์มข้อเสนอแนะ</a> โดยใส่อีเมลของคุณหากต้องการคำตอบ หรือทาง<a href="https://www.facebook.com/profile.php?id=61595802609997" target="_blank" rel="noopener">หน้า Facebook</a></p>']]
    ]
  }
};
