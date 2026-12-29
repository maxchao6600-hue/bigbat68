// Topic-specific examples, follow-up questions and contextual references.
const topics={
login:['A login loop on a new phone','Log masuk berulang pada telefon baharu',
'You enter your ID, receive a code and land back on the first screen. Note the time of that return and whether you switched between an in-app browser and your usual browser. Leave the code out of your notes. A successful code request alone does not confirm that the session opened.',
'Anda memasukkan ID, menerima kod dan kembali ke skrin awal. Catat masa dan sama ada anda bertukar daripada pelayar dalam aplikasi kepada pelayar biasa. Jangan catat kod itu. Permintaan kod yang berjaya tidak semestinya bermakna sesi telah dibuka.',
'Should I create a second account after changing phones?','Perlukah saya membuat akaun kedua selepas menukar telefon?',
'A device change alone does not require a new identity. Check your saved ID and recovery channel first.','Menukar peranti sahaja tidak memerlukan identiti baharu. Semak ID dan saluran pemulihan dahulu.','contact-us','Draft a recovery enquiry','Sediakan pertanyaan pemulihan'],
register:['How to recognise an unfinished registration','Cara mengenal pasti pendaftaran yang belum selesai',
'An SMS receipt confirms delivery of a message. An account confirmation usually identifies the account or shows a completion screen. If the only record you have is an SMS, note when you requested it and check the original page before starting again.',
'Resit SMS menunjukkan mesej telah dihantar. Pengesahan akaun biasanya memaparkan ID atau skrin selesai. Jika anda hanya menerima SMS, catat masa permintaan dan semak halaman asal sebelum mencuba lagi.',
'Why does the destination have a different name?','Mengapa nama laman destinasi berbeza?',
'The button opens bb58585858.com with a referral identifier. The external site controls its own form, data collection and terms.','Butang membuka bb58585858.com dengan ID rujukan. Borang, pengumpulan maklumat dan terma dikendalikan laman luar itu.','privacy','Review how referral links work','Semak penggunaan pautan rujukan'],
promotion:['Three dates in one offer','Tiga tarikh dalam satu tawaran',
'A notice might list a campaign end, a claim deadline and a separate expiry for a credited balance. Copy all three labels with their time zones. If a screenshot shows only a countdown, it may be impossible to tell which deadline it represents.',
'Sesuatu notis mungkin menyatakan tarikh akhir kempen, tarikh tuntutan dan tempoh sah baki yang dikreditkan. Catat ketiga-tiga label bersama zon waktu. Paparan kira detik sahaja mungkin tidak menjelaskan tarikh akhir yang dimaksudkan.',
'Does a turnover figure equal a cash balance?','Adakah angka pusing ganti sama dengan baki tunai?',
'No. Turnover describes a condition. The balance available for withdrawal is recorded separately.','Tidak. Pusing ganti merujuk kepada syarat. Baki yang boleh dikeluarkan dicatat secara berasingan.','payment-methods','Compare balance and transaction records','Bandingkan baki dan rekod transaksi'],
download:['When two icons open different pages','Apabila dua ikon membuka halaman berlainan',
'After a device transfer, an old shortcut may still point to a page you saved months ago. Compare the full address with your previous record. If it differs, close the page and confirm the destination separately. A familiar icon is easy to copy.',
'Selepas bertukar peranti, pintasan lama mungkin masih membuka halaman yang disimpan dahulu. Bandingkan alamat penuh dengan rekod lama. Jika berbeza, tutup halaman dan sahkan destinasi secara berasingan. Ikon mudah disalin.',
'Can clearing a shortcut close my account?','Adakah memadam pintasan menutup akaun?',
'Removing a bookmark only removes the saved route. Account closure requires a separate request to the provider.','Memadam penanda buku hanya membuang alamat tersimpan. Penutupan akaun memerlukan permintaan berasingan kepada penyedia.','login','Check a recurring sign-in issue','Semak masalah log masuk berulang'],
agent:['A referral is not a support ticket','Rujukan dan tiket sokongan',
'Suppose a contact sends a referral URL and asks for a recovery code to “activate support”. Stop there. A referral identifies a source of traffic. It does not grant permission to access your account. Contact the provider through an independently confirmed route.',
'Jika seseorang memberi pautan rujukan lalu meminta kod pemulihan untuk mengaktifkan bantuan, hentikan urusan. Kod rujukan hanya menunjukkan sumber lawatan. Ia tidak memberi kebenaran untuk mengakses akaun anda.',
'Does BigBat68 handle agent applications?','Adakah BigBat68 mengurus permohonan ejen?',
'No. The editorial mailbox cannot issue partner IDs, review contracts or approve commissions.','Tidak. Editor tidak boleh mengeluarkan ID rakan niaga, menyemak kontrak atau meluluskan komisen.','disclaimer','Read the referral disclosure','Baca penjelasan rujukan'],
casino:['Reading a round statement','Membaca penyata pusingan',
'Imagine a history showing RM30 at the start, a RM5 debit and a RM3 credit. The closing balance is RM28. A result panel that highlights only the RM3 credit leaves out the cost. Use the opening and closing figures to check the net change.',
'Bayangkan baki awal RM30, debit RM5 dan kredit RM3. Baki akhir ialah RM28. Paparan yang menonjolkan kredit RM3 sahaja tidak menunjukkan kos pusingan. Semak perubahan bersih menggunakan baki awal dan akhir.',
'Do two games from the same studio share rules?','Adakah dua permainan daripada studio sama mempunyai peraturan serupa?',
'Look up each title and version separately. The studio name alone does not identify the paytable or settlement rules.','Semak tajuk dan versi setiap permainan. Nama studio sahaja tidak menentukan jadual bayaran atau peraturan penyelesaian.','our-games','Find a game by format','Cari permainan mengikut format'],
'our-games':['A provider can appear twice','Mengapa nama penyedia berulang',
'JILI appears under slots and fishing in this directory. Pragmatic Play and Playtech appear in both slots and live casino. The label on each image identifies the format. Selecting an image opens an explanation of that format.',
'JILI disenaraikan dalam slot dan memancing. Pragmatic Play dan Playtech muncul dalam slot serta kasino langsung. Label gambar mengenal pasti kategori. Pilih imej untuk membaca penerangan format tersebut.',
'Why does the sports filter include horse racing?','Mengapa penapis sukan merangkumi lumba kuda?',
'This directory groups event-based results together. An event label and a software provider are different kinds of listing.','Direktori ini mengumpulkan keputusan berasaskan acara. Nama acara dan penyedia perisian ialah jenis senarai yang berbeza.','casino','See the comparison table','Lihat jadual perbandingan'],
'payment-methods':['One reference, two dates','Satu rujukan, dua tarikh',
'A transfer shown at 16:20 UTC on 9 May appears as 00:20 MYT on 10 May. Search both dates before reporting a missing entry. Compare the currency and masked reference too. Matching amounts alone can be misleading if two transactions were identical.',
'Pindahan pada 16:20 UTC, 9 Mei bersamaan 00:20 MYT, 10 Mei. Semak kedua-dua tarikh, mata wang dan sebahagian nombor rujukan. Jumlah yang sama sahaja tidak mencukupi jika terdapat dua transaksi bernilai serupa.',
'Should I email my full statement to BigBat68?','Perlukah saya menghantar penyata penuh kepada BigBat68?',
'No. We cannot reconcile personal transactions. Ask the provider which evidence it needs and how to submit it privately.','Tidak. Kami tidak boleh menyemak transaksi peribadi. Tanya penyedia tentang bukti dan cara penyerahan yang selamat.','contact-us','Prepare a payment enquiry','Sediakan pertanyaan pembayaran'],
'responsible-gaming':['Helping someone close to you','Membantu orang terdekat',
'Choose a quiet moment and describe a change you have noticed. “I noticed the bills are overdue. Would it help to look for support together?” gives the person room to answer. Family members can seek support for themselves too.',
'Pilih masa yang tenang dan terangkan perubahan yang anda perhatikan. Contohnya, “Saya nampak beberapa bil tertunggak. Mahukah kita mencari bantuan bersama?” Ahli keluarga juga boleh mendapatkan sokongan untuk diri sendiri.',
'Can I ask for restrictions without explaining my losses?','Bolehkah saya meminta sekatan tanpa menyatakan kerugian?',
'Start by stating the restriction you want and ask for written confirmation. The provider may need to verify account ownership.','Nyatakan sekatan yang diperlukan dan minta pengesahan bertulis. Penyedia mungkin perlu mengesahkan pemilik akaun.','privacy','Check what information stays on your device','Semak maklumat yang kekal pada peranti'],
'contact-us':['What a useful correction looks like','Contoh pembetulan yang berguna',
'Example subject: “Payment guide — time conversion”. In the message, identify the paragraph, quote the time shown, give the corrected time with its zone and include a public reference. That gives the editor enough information to reproduce the issue.',
'Contoh tajuk e-mel: “Panduan pembayaran — penukaran masa”. Nyatakan perenggan, masa yang dipaparkan, pembetulan bersama zon waktu dan rujukan awam supaya editor boleh menyemak isu itu.',
'Does copying the draft send an email?','Adakah menyalin draf menghantar e-mel?',
'No. The button only copies text. Choose the intended recipient in your own email or support app.','Tidak. Butang hanya menyalin teks. Pilih penerima sendiri dalam aplikasi e-mel atau sokongan.','editorial','How we review corrections','Cara kami menilai pembetulan'],
slots:['Cost per line and total cost','Kos segaris dan jumlah kos','A history entry with 20 active lines at RM0.05 each represents RM1 for that spin. If the display already says “total”, do not multiply it again. Extra features can appear as separate entries.','Rekod 20 garis aktif pada RM0.05 setiap satu bersamaan RM1 bagi satu putaran. Jika label sudah menyatakan jumlah, jangan darab sekali lagi. Ciri tambahan mungkin direkodkan berasingan.','What does a denomination mean?','Apakah maksud denominasi?','It is the currency value assigned to one credit in that game.','Nilai mata wang bagi satu kredit dalam permainan tersebut.','casino','Read a round statement','Baca penyata pusingan'],
live:['When the countdown and video disagree','Apabila pemasa dan video berbeza','A delayed video may show cards still being dealt after the entry window has closed. Record the table and round ID. The table history is the place to check whether an entry was accepted.','Video yang lewat mungkin menunjukkan kad masih diedarkan selepas masa tamat. Catat meja dan ID pusingan. Semak sejarah meja untuk mengesahkan penerimaan.','What if two tables share a name?','Bagaimana jika nama meja sama?','Include the provider, table ID and time zone with the record.','Sertakan penyedia, ID meja dan zon waktu dalam rekod.','contact-us','Prepare an issue report','Sediakan laporan isu'],
sports:['A draw and a qualifying team','Seri dan pasukan yang layak','A match can end 1–1 after regular time while one side later qualifies on penalties. A regular-time result and a qualification result can therefore both be correct. Check the exact event label before comparing records.','Perlawanan boleh seri 1–1 pada masa biasa sebelum satu pasukan layak melalui penalti. Kedua-dua keputusan itu boleh betul. Semak label acara sebelum membandingkan rekod.','Which date should I search?','Tarikh mana perlu dicari?','Use the time zone in the event history and check the adjacent date for late fixtures.','Gunakan zon waktu sejarah acara dan semak tarikh bersebelahan bagi perlawanan lewat.','casino','Compare event and round records','Bandingkan acara dan pusingan'],
fish:['One tap, several entries','Satu sentuhan, beberapa catatan','A log showing five shots at RM0.20 represents RM1 in total. A single animation may cover the full burst. Check whether the log groups shots or records each separately before adding entries.','Lima tembakan pada RM0.20 setiap satu berjumlah RM1. Satu animasi mungkin mewakili beberapa tembakan. Semak sama ada rekod dikumpulkan sebelum menjumlahkannya.','What does a target label tell me?','Apakah maksud label sasaran?','It identifies a target type. The rules explain how its value is assigned.','Label mengenal pasti jenis sasaran. Peraturan menerangkan cara nilai diberikan.','our-games','Find fishing titles','Cari permainan memancing']
}
module.exports=function inside({t,link,bm,features}){
 function example(k){
 const a=topics[k]
 if(!a)return ''
 const pair=i=>t(a[i],a[i+1])
 const extra=({promotion:features.clock,sports:features.clock,'payment-methods':features.statusTable+'<p>'+features.alert+'</p>',agent:'<p>'+features.alert+'</p>'})[k]||''
 return '<section class="example"><div><small>'+t('Field notes','Nota panduan')+'</small><h2>'+pair(0)+'</h2></div><div><p>'+pair(2)+'</p>'+extra+link(a[8],pair(9)+' →','more')+'</div></section>'
 }
 function follow(k){const a=topics[k];return a?features.details([[t(a[4],a[5]),t(a[6],a[7])]]):''}
 return {example,follow}
}
