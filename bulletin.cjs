module.exports=({k,t,link})=>{
 const record=(a,b,x,y,id)=>'<li><strong>'+t(a,b)+'</strong><p>'+t(x,y)+' '+link(id)+' →</p></li>'
 const latest=[
 record('Check a date across midnight','Semak tarikh selepas tengah malam','The time converter shows whether a UTC entry belongs to the same Malaysian date or the next one. A Friday night event can appear in Saturday’s history.','Penukar waktu menunjukkan sama ada catatan UTC jatuh pada hari yang sama atau hari berikutnya di Malaysia. Acara malam Jumaat boleh muncul dalam rekod Sabtu.','sports'),
 record('Filter the help centre','Tapis pusat bantuan','Type a phrase such as “code” or “bank” to narrow the questions. Clearing the box restores the full list. Searches stay on your device.','Taip perkataan seperti “kod” atau “bank” untuk menapis soalan. Kosongkan ruangan untuk melihat semua soalan. Carian kekal pada peranti anda.','faq'),
 record('Read a transaction from both sides','Semak kedua-dua rekod transaksi','A new example pairs a bank entry with an account record across two calendar days. The guide also explains when a missing transfer may need urgent attention.','Contoh baharu memadankan rekod bank dengan rekod akaun pada dua tarikh. Panduan juga menjelaskan bila pindahan memerlukan tindakan segera.','payment-methods')
 ]
 const rows={
 news:latest,
 'news/account-guides':[
 record('I have a confirmation, but my phone is new','Saya ada pengesahan tetapi telefon saya baharu','Start with the account identifier in the confirmation. Keep the password recovery message separate from the original registration record.','Semak ID pada pengesahan. Bezakan mesej pemulihan kata laluan daripada rekod pendaftaran asal.','login'),
 record('A code arrived without a completion screen','Kod diterima tanpa skrin selesai','The new registration example explains why receiving a message alone cannot tell you whether an account was created.','Contoh pendaftaran menerangkan mengapa penerimaan mesej sahaja tidak membuktikan akaun telah dibuat.','register')],
 'news/game-directory':[
 record('One name, two formats','Satu nama, dua format','JILI has separate entries for slots and fishing. Select the filter first to avoid confusing cost per spin with cost per shot.','JILI mempunyai entri slot dan memancing. Pilih penapis untuk membezakan kos putaran dan tembakan.','our-games'),
 record('Find the right unit','Cari unit yang betul','The new comparison groups games by the unit shown in the history. A table rounds off at a deadline, while sports are tied to a scheduled event.','Jadual perbandingan mengumpulkan permainan mengikut unit dalam rekod. Meja mengikut pemasa dan sukan mengikut jadual acara.','casino')],
 about:[
 record('Who publishes this guide?','Siapakah penerbit panduan ini?','BigBat68 is the name of this publication. Questions about text or artwork go to the editorial mailbox. Messages intended for an account provider should stay with that provider.','BigBat68 ialah nama penerbitan ini. Hantar pertanyaan teks atau gambar kepada editor. Urusan akaun perlu dirujuk terus kepada penyedia.','contact-us'),
 record('How is it funded?','Bagaimana laman ini dibiayai?','The external registration link carries a referral ID. BigBat68 may receive compensation. Illustrative terms remain labelled even where a referral is present.','Pautan pendaftaran luar mengandungi ID rujukan. BigBat68 mungkin menerima komisen. Contoh syarat tetap dilabelkan dengan jelas.','disclaimer')],
 editorial:[
 record('An amount without a date','Jumlah tanpa tarikh','A cropped promotion screenshot cannot establish a current offer. We look for a complete, dated set of terms before describing a rate as active.','Gambar promosi yang dipotong tidak membuktikan tawaran masih aktif. Kami memerlukan terma penuh bertarikh untuk mengesahkan kadar.','promotion'),
 record('A provider illustration','Gambar penyedia','Artwork can identify a format and brand. It cannot confirm that a table is open now. The directory links to the source of the supplied artwork.','Imej boleh mengenal pasti format dan jenama. Ia tidak mengesahkan meja sedang dibuka. Sumber imej dipautkan pada direktori.','our-games')],
 privacy:[
 record('While browsing','Semasa melayari','The search index is downloaded when you open search. The filter and time conversion run in the browser. No search query or time value is added to the page address.','Indeks dimuat turun apabila carian dibuka. Penapisan dan penukaran masa berlaku pada pelayar. Nilai carian dan masa tidak ditambah pada alamat halaman.','faq'),
 record('When you email us','Apabila anda menghantar e-mel','A mail link opens your email app. Sending shares your address, message and any attachments with the inbox provider and editor. For privacy enquiries, identify the page and avoid sending account data.','Pautan membuka aplikasi e-mel. Penghantaran berkongsi alamat, mesej dan lampiran dengan penyedia e-mel dan editor. Nyatakan halaman tanpa data akaun.','contact-us')],
 terms:[
 record('Reporting an error','Melaporkan ralat','If a calculation example is unclear, quote its inputs and the expected output. The editorial team can review the example only.','Jika contoh pengiraan kurang jelas, nyatakan input dan hasil yang dijangka. Editor hanya boleh menyemak contoh itu.','contact-us'),
 record('Leaving this site','Meninggalkan laman ini','Before submitting information to another site, read its terms and privacy notice. A third party decides how it processes a request.','Baca syarat dan notis privasi laman lain sebelum menghantar maklumat. Pihak luar menentukan cara permintaan diproses.','privacy')],
 disclaimer:[
 record('The destination of a referral','Destinasi pautan rujukan','The registration button identifies bb58585858.com before you leave BigBat68. The link includes a referral identifier. We do not see the fields you type on the other site.','Butang pendaftaran memaparkan bb58585858.com sebelum anda meninggalkan BigBat68. Pautan mengandungi ID rujukan. Kami tidak melihat butiran yang ditaip di laman luar.','privacy'),
 record('Why some details are absent','Mengapa sesetengah butiran tiada','An app version, bank list or promotion can change. We omit specifics when a dated source is unavailable.','Versi aplikasi, senarai bank dan promosi boleh berubah. Butiran digugurkan apabila sumber bertarikh tidak tersedia.','editorial')]
 }
 if(!rows[k])return ''
 const heading=k==='news'?t('New tools in the guide','Alat baharu dalam panduan'):k.startsWith('news/')?t('How to use this update','Cara menggunakan kemas kini ini'):t('What this means for you','Maknanya untuk anda')
 return '<section class="bulletin"><small><time datetime="2026-12-29">'+t('29 Dec 2026','29 Dis 2026')+'</time></small><h2>'+heading+'</h2><ul>'+rows[k].join('')+'</ul></section>'
}
