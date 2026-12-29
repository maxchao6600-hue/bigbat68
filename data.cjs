const stories=['news/account-guides','news/game-directory']
const questions={
 'Account access':[
 ['Do login and sign in use different accounts?','Both describe access to an existing account. Start with the identifier you used when registering.','login'],
 ['Why is my number already registered?','It may belong to an earlier account. Check for a previous registration message before requesting another account.','register'],
 ['What if a reset code arrives twice?','Check the time of the latest request. Enter a code only on the page where you initiated recovery.','login']],
 'Mobile and games':[
 ['Where is the Android download?','We have no verified APK link. The mobile guide explains how to distinguish an installer from a browser shortcut.','download'],
 ['Are the game images playable?','The images lead to explanations of the rules and interface. This site does not host games.','our-games'],
 ['Does a high RTP predict my next result?','No. It describes a theoretical average over many rounds.','casino']],
 'Offers and payments':[
 ['Why might turnover totals differ?','The base amount and the contribution percentage can both change the credited amount.','promotion'],
 ['Which banks are supported?','We have no confirmed bank list. Check the current options for deposits and withdrawals separately.','payment-methods'],
 ['Does an agent handle a failed withdrawal?','Ask the account provider to trace the reference. A referral partner may have no access to transaction records.','agent']],
 'Help and support':[
 ['Can this site reset my password?','Only your provider can access those records. Prepare a short issue summary for its support team.','contact-us'],
 ['How can I request a break?','Ask about account restrictions, time-outs and self-exclusion. The guide includes a message you can use.','responsible-gaming'],
 ['Is this an official operator site?','This is an independent English and Malay guide for Malaysian readers.','about']]
}
const related={home:['download','promotion','payment-methods'],login:['register','download','contact-us'],register:['login','payment-methods','responsible-gaming'],promotion:['payment-methods','casino','responsible-gaming'],agent:['about','contact-us','faq'],download:['login','faq','contact-us'],casino:['our-games','promotion','responsible-gaming'],'our-games':['casino','faq','responsible-gaming'],'payment-methods':['contact-us','promotion','faq'],'responsible-gaming':['contact-us','about'],about:['news','contact-us','responsible-gaming'],'contact-us':['login','payment-methods','responsible-gaming'],news:['about','contact-us'],[stories[0]]:['login','register'],[stories[1]]:['our-games','casino']}
const titles={home:'BigBat Malaysia | Login, Register & Online Casino Guide',login:'BigBat Login Malaysia | Sign In & Account Recovery',register:'BigBat Register Malaysia | Account Setup & Verification',promotion:'BigBat Promotion Malaysia | Bonus Terms & Turnover',download:'BigBat Download | Android & iPhone Access Guide',agent:'BigBat Agent Malaysia | Roles & Partnership Questions',casino:'BigBat Online Casino Guide | Compare Game Formats',faq:'BigBat FAQ | Account, App & Payment Help',news:'BigBat News | Malaysia Guide Updates','our-games':'BigBat Games | Slots, Live Casino, Sports & Fishing','payment-methods':'BigBat Payment Methods | Deposits & Withdrawals','responsible-gaming':'Responsible Gaming | Limits & Support | BigBat Malaysia',about:'About Us | BigBat Malaysia Editorial Guide','contact-us':'Contact Us | BigBat Malaysia Support & Enquiry Guide'}
const types={home:'WebPage',about:'AboutPage','contact-us':'ContactPage',news:'CollectionPage','our-games':'CollectionPage'}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;')
module.exports={questions,titles,types,related,esc,stories}



