---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acc3b8cf30d790c3e1e61bc9ae6010b813a890e0815316dee1d00fe8498dcaa0
title: Flerfaktorsautentisering och Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee64f33fb2df8c0250c3feb6f80afc3a28b4f10d5eb953f35747529ffc8ddbeb
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Flerfaktorsautentisering och Tableau Cloud

[Som en del av det bredare Salesforce-ekosystemet](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) kräver vi att ni, platsägarna, konfigurerar kontosäkerhetsmekanismer för er och era användare. Hur du aktiverar kontosäkerhet beror på vilken teknik som är tillgänglig inom organisationen. Flerfaktorsautentisering (MFA) är ett krav för Tableau Cloud från och med den 1 februari 2022. MFA är ett effektivt verktyg som förbättrar säkerheten vid inloggning och skyddar din organisation och dess data mot säkerhetshot. Du hittar mer information i [Salesforce Multi-Factor Authentication FAQ](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) i Salesforce-hjälpen.

För att uppfylla kravet på flerfaktorsautentisering (kallas även MFA) kan ni använda er identitetsprovider (IdP) för enkel inloggning. Om ni inte samarbetar direkt med en identitetsleverantör kan du aktivera flerfaktorsautentisering (MFA) för Tableau-autentisering med hjälp av funktionen Tableau med MFA.

**Viktigt:** Om du väljer att använda Tableau med MFA, granska då detta ämne i sin helhet, särskilt [Få tillgång till platsen igen efter att ha blivit utelåst](#mfa_lockedout).

## Användarkonton och flerfaktorsautentisering

Flerfaktorsautentisering (MFA) är en säker kontoautentiseringsmetod som kräver att användarna bevisar sin identitet genom att tillhandahålla två eller flera uppgifter (faktorer) när de loggar in på Tableau Cloud. Den första faktorn är de unika uppgifter som användarna känner till: deras användarnamn och lösenord. Andra faktorer är verifieringsmetoder som användarna har tillgång till, till exempel en autentiseringsapp, en säkerhetsnyckel eller ett inbyggt autentiseringsprogram.

Genom att tillämpa flera faktorer när användare loggar in på Tableau Cloud gör MFA det svårare för vanliga hot som phishing-attacker och kontoövertaganden att lyckas. MFA är ett effektivt verktyg som förbättrar säkerheten vid inloggning och skyddar din organisation och dess data mot säkerhetshot.

> **Rekommenderad metod – enkel inloggning med flerfaktorsautentisering:** Om du för närvarande använder organisationens identitetsprovider för enkel inloggning (SSO-IdP) med flerfaktorsautentisering för att öka säkerheten fortsätter du med detta. Om inte ska du, för att uppfylla MFA-kravet, konfigurera din plats att använda SSO och aktivera MFA med din SSO-IdP. Du kan konfigurera dina platsanvändare att autentisera med Google-, Salesforce- eller SAML-leverantör.
> 
> **Alternativ metod – Tableau med flerfaktorsautentisering**: Om du inte arbetar direkt med en identitetsprovider för enkel inloggning, eller om du använder TableauID, kan du uppfylla kravet på flerfaktorsautentisering genom att aktivera det med Tableau-autentisering. Detta aktiverar ett ytterligare steg med en verifieringsmetod för att användaren ska autentiseras på platsen.
> 
> Tableau med MFA stöder följande verifieringsmetoder:
> 
> - Autentiseringsapp för Salesforce
> - Autentiseringsappar med tidsbaserade engångskoder (TOTP) från andra tillverkare, bland annat Google Authenticator, Microsoft Authenticator och Authy
> - Säkerhetsnycklar med stöd för WebAuthn eller U2F, som Yubico YubiKey och Googles Titan-säkerhetsnycklar
> - Inbyggda autentiseringsmetoder, inklusive Touch ID, Face ID och Windows Hello
> - Återställningskoder (endast som reservmetod)
> 
> **Viktigt:** Säkerhetsnycklar med stöd för WebAuthn eller U2F och inbyggda autentiseringsenheter kan inte användas vid autentisering till Tableau Cloud från Tableau Desktop, Tableau Prep Builder, Tableau Bridge och Tableau Content Migration Tool. Om någon av dessa autentiseringsmetoder har registrerats kan du (och dina användare) registrera en ytterligare autentiseringsmetod från din sida Mina kontoinställningar i Tableau Cloud.
> 
> För att jämföra verifieringsmetoder som stöds och granska användningskrav i ämnet, se [Verifieringsmetoder för flerfaktorsautentisering](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) i Salesforce-hjälpen.

## Aktivera MFA med Tableau-autentisering

Om organisationen inte arbetar direkt med en identitetsprovider för enkel inloggning kan du uppfylla kravet på flerfaktorsautentisering med standardautentiseringen Tableau med MFA. Mer information finns i [Om flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/security_auth.htm#mfa_requirement).

Om Tableau inte har uppdaterat platsen så att den kräver Tableau med MFA än följer du de här stegen för att aktivera flerfaktorsautentisering (MFA). Du kan också titta på en översikt över den här processen i videon [Multi-Factor Authentication Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI) på YouTube.

1. Logga in på Tableau Cloud med dina inloggningsuppgifter som platsadministratör och gå till sidan Användare.
2. Gör följande bredvid den första användaren som listas:
    
    1. Klicka på menyn Åtgärder, välj Autentisering och välj sedan Tableau med MFA.
        
        ![En dialogruta med alternativ för att autentisera användare med eller utan flerfaktorsautentisering.](/tableau/current/sv-se/online/sv-se/Img/mfa_option_new_sites.png)
    2. Spara ändringarna genom att klicka på Uppdatera.
3. Upprepa steg 2 för varje användare som listas, även platsadministratörer.

När användarna har loggat in på Tableau Cloud med sina Tableau-användarnamn och -lösenord uppmanas de att välja en verifieringsmetod som stöds. För mer information om användarprocessen för registrering och hantering av en verifieringsmetod, se [Registrera dig för flerfaktorsautentisering](https://help.tableau.com/current/online/sv-se/to_signin.htm#mfa_register_user).

Du kan titta på en översikt över inloggning med flerfaktorsautentisering för Tableau Bridge, tabcmd 2.0 och Tableau REST API i videon [Multi-Factor Authentication: Post Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) på YouTube.

### Bästa praxis för flerfaktorsautentisering för platsadministratörskonton

När du aktiverar Tableau med flerfaktorsautentisering för användarna rekommenderar vi följande bästa praxis för platsadministratörskontona:

- **Registrera minst två verifieringsmetoder:** För varje platsadministratörskonto registrerar du minst två verifieringsmetoder för att minska risken för att bli utelåst från platsen. När du har registrerat en primär verifieringsmetod rekommenderar vi att du till exempel lägger till alternativet Återställningskoder för att generera en uppsättning återställningskoder som reservmetod.
- **Ange minst ett platsadministratörskonto för att hantera användare och flerfaktorsautentisering:** Ange minst ett platsadministratörskonto (platsadministratör – Creator eller platsadministratör – Explorer) som har behörighet att hantera användare och inställningar för flerfaktorsautentisering. Detta kan bidra till att förhindra förseningar i administratörsåtkomst om en annan administratör blir utelåst från platsen.

### Hantera verifieringsmetoder

Du (och dina användare) kan hantera verifieringsmetoder från sidan Inställningar för Mitt konto När du har klickat på länken Hantera verifieringsmetoder för flerfaktorsautentisering kan du lägga till eller ta bort ytterligare verifieringsmetoder samt lägga till återställningskoder.

![En böjd pil som pekar på en lista med verifieringsmetoder.](/tableau/current/sv-se/online/sv-se/Img/mfa_manage_methods.png)

### Om återställningskoder – endast i nödfall

För att minska risken för ett utelåsningsscenario rekommenderar vi att du (och dina användare) lägger till alternativet Återställningskoder som säkerhetskopia efter att du har registrerat dig för MFA. Med återställningskoder, som bara ska användas i nödfall, kan du logga in på Tableau Cloud om du inte har tillgång till dina vanliga metoder för flerfaktorsautentisering. Om du lägger till alternativet för återställningskoder genereras en lista med tio engångskoder som du kan använda för att logga in på Tableau Cloud.

**Viktigt:** 

- Eftersom listan med koder inte är tillgänglig efter att du har lagt till alternativet Återställningskoder ska du omedelbart kopiera och lagra dessa koder på en säker plats för användning i nödsituationer.
- Återställningskoderna ska inte användas som primär verifieringsmetod utan ska endast användas som **reservmetod**. Återställningskoderna ska bara användas i nödfall, när du inte har tillgång till dina vanliga verifieringsmetoder för flerfaktorsautentisering.

### Få tillgång till platsen igen efter att ha blivit utelåst

**Viktigt:** Vi rekommenderar starkt att du (och dina användare) registrerar alternativet Återställningskoder för att undvika att bli utelåst från din plats. Återställningskoder ska endast användas i nödfall.

Om du blir av med alla dina vanliga verifieringsmetoder måste du återställa dina verifieringsmetoder för flerfaktorsautentisering innan du kan få åtkomst till platsen igen. Processen för att återställa dina verifieringsmetoder för flerfaktorsautentisering beror på vilken roll du har och om du tillhör en eller flera platser. Granska tabellen nedan för att bestämma ditt nästa steg.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Din roll</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Målanvändare</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Målmedlemskap på plats</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kan återställa MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anledning eller nästa steg</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Platsadministratör</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Platsadministratör eller platsanvändare</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">En plats</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Återställ verifieringsmetoder från sidan <span class="uicontrol">användare</span>. Mer information finns i <a href="#reset_verifiers" class="xref">Återställa verifieringsmetoder</a> nedan.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flera platser, samma klient</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Platsadministratörer kan inte återställa verifieringsmetoder för flerfaktorsautentisering för användare med flera platser. Det är endast TCM-molnadministratörer som kan återställa verifieringsmetoderna för användare på flera platser. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/cloud_manager_auth.htm#reset_mfa" class="xref">Återställa verifieringsmetoder</a> för Tableau Cloud Manager.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flera platser, olika klienter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Av säkerhetsskäl kan varken platsadministratörer eller TCM-molnadministratörer återställa verifieringsmetoderna för användare på flera klienter. Mer information finns i <a href="#reset_verifiers_multi_tenant" class="xref">Om att återställa verifieringsmetoder för användare på flera klienter</a> nedan.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Enda platsadministratören på platsen</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Dig själv</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">En plats</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Kontakta din kontoansvarige hos Tableau. Mer information finns i <a href="#reset_verifiers_only_admin" class="xref">Få tillbaka din åtkomst till platsen som den enda platsadministratören</a> nedan.</td></tr></tbody></table>

#### Återställa verifieringsmetoder

För att aktivera platsåtkomst kan du återställa verifieringsmetoderna för flerfaktorsautentisering från sidan Användare i Tableau Cloud.

**Viktigt:** Av säkerhetsskäl kan platsadministratörer endast återställa verifieringsmetoderna för användare som tillhör en enda plats. Men om du även är molnadministratör kan du använda Tableau Cloud Manager (TCM) för att [återställa verifieringsmetoderna](https://help.tableau.com/current/online/sv-se/cloud_manager_auth.htm#reset_mfa) för användare på flera platser. Om det är något av de här kraven som du inte uppfyller kan du kontakta Tableaus support och öppna ett supportärende för att återställa en användares verifieringsmetoder. Mer information finns i [Skapa ett ärende i Salesforce Help](https://help.salesforce.com/s/articleView?id=000393090&type=1) (på engelska) i kunskapsbasen.

1. Logga in på Tableau Cloud som platsadministratör.
2. Navigera till sidan Användare och välj den användare som behöver återfå åtkomst till platsen.
3. Klicka på menyn Åtgärder och välj Återställ MFA-verifierare.
4. På användarens profilsida klickar du på fliken Inställningar och sedan på knappen Återställ MFA-verifierare.  
    **Obs!** För att se knappen Återställ MFA-verifierare måste användarens autentiseringsmetod vara inställd på Tableau med MFA.
5. När verifieringsmetoderna för flerfaktorsautentisering har återställts kontaktar du användaren och ber dem följa proceduren som beskrivs i [Registrera dig för flerfaktorsautentisering](https://help.tableau.com/current/online/sv-se/to_signin.htm#mfa_register_user) för att registrera sig för flerfaktorsautentisering igen.

**Obs!** Om du vill återställa verifieringsmetoderna för användare på flera platser eller för Tableau Cloud Manager-användare (TCM) läser du [Återställa verifieringsmetoder](https://help.tableau.com/current/online/sv-se/cloud_manager_auth.htm#reset_mfa) för molnadministratörer.

#### Få tillbaka din åtkomst till platsen som den enda platsadministratören

Om du är den enda platsadministratören och du blir av med alla dina vanliga verifieringsmetoder måste du kontakta din kontoansvarige hos Tableau.

För att du ska få tillgång till Tableau Cloud igen måste Tableau först bekräfta din identitet manuellt och sedan återställa dina verifieringsmetoder. För att säkerställa en smidig kontoåterställningsprocess bör du tänka på följande:

- Tableau kan använda information från din TableauID-profil (på [Tableau.com](http://tableau.com/sv-se/)) för att bekräfta vem du är. Därför är det viktigt att hålla din profilinformation, till exempel ditt telefonnummer, uppdaterad. Mer information om hur du redigerar din TableauID-profil finns i [Ändra ditt namn, din titel eller din e-postadress i Tableau Community](https://community.tableau.com/s/changing-contact-information) (på engelska) på Tableau Community-webbplatsen.
- Om du har Premium Support och behöver hjälp på helgen kan du registrera ett Tableau Support-ärende. Mer information finns i kunskapsartikeln [Skicka in ett ärende från webbformuläret](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=sv-se) (på engelska) i Tableaus kunskapsbas.

Du hittar mer information i kunskapsartikeln [Tableau Cloud Reset Authenticator för Tableau-ID med flerfaktorsautentisering](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=sv-se) (på engelska).

#### Om att återställa verifieringsmetoder för användare på flera klienter

Av säkerhetsskäl måste du kontakta Tableaus support för att återställa flerfaktorsautentisering med Tableau-verifieringsmetoder för användare som hör till platser över flera klienter.

Kontakta Tableaus support genom att följa stegen som beskrivs i kunskapsartikeln [Så här skapar du ett ärende i Salesforce-hjälpen](https://help.salesforce.com/s/articleView?id=000393090&type=1) (på engelska).