---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20801e93ed0113e99dce370d5755087430b101ea471efd8333dba2596831253c
title: Konfigurera SAML med AD FS
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/saml_config_adfs.md
canonical_url: https://help.tableau.com/current/online/sv-se/saml_config_adfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 639c44992537c0dd189fd9f2f9d67d0257a0f409b7571311c65cbb57ed8b7a81
description: Configure AD FS as a SAML identity provider for Tableau Cloud or TCM.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SAML med AD FS

Du kan konfigurera Active Directory Federation Services (AD FS) som en SAML-identitetsleverantör och lägga till Tableau Cloud eller Tableau Cloud Manager (TCM) i dina program med stöd för enkel inloggning. När du integrerar AD FS med SAML och Tableau Cloud eller TCM kan dina användare logga in på Tableau Cloud eller TCM med sina standardautentiseringsuppgifter för nätverket.

**Obs!** 

- De här stegen gäller ett program från en utomstående tillverkare och kan ändras utan vår vetskap. Om de steg som beskrivs här inte motsvarar vad du ser med ditt IdP-konto kan du använda de allmänna [konfigurationsstegen för SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#SAML) och i kombination med IdP-dokumentationen.
- Från och med februari 2022 krävs flerfaktorsautentisering (MFA) via er SAML-identitetsprovider (IdP) för enkel inloggning för Tableau.
- Konfigurationsstegen i identitetsprovidern kan vara i en annan ordning än vad du ser i Tableau.

## Förutsättningar

Din miljö måste ha följande innan du kan konfigurera Tableau Cloud eller TCM och SAML med AD FS:

- En server som kör Microsoft Windows Server 2008 R2 (eller senare) med AD FS 2.0 (eller senare) och som har IIS installerat.
- Vi rekommenderar att du säkrar din AD FS-server (med exempelvis en omvänd proxy). När din AD FS-server är tillgänglig utanför din brandvägg kan Tableau omdirigera användare till inloggningssidan som AD FS är värd för.
- För Tableau Cloud: Ett platsadministratörskonto som använder Tableau med flerfaktorsautentisering. Om enkel inloggning med SAML misslyckas kan du fortfarande logga in på Tableau Cloud som platsadministratör.
- För TCM: Ett platsadministratörskonto som använder Tableau med flerfaktorsautentisering. Om enkel inloggning med SAML misslyckas kan du fortfarande logga in i TCM.

## Steg 1: Komma igång

Gör följande i Tableau Cloud:

1. Logga in på Tableau Cloud\-platsen som platsadministratör och välj Inställningar > Autentisering.
2. På fliken Autentisering klickar du på knappen Ny konfiguration, väljer SAML i listrutan Autentisering och anger sedan ett namn för konfigurationen.
    
    ![Skärmbild av autentiseringsinställningar för Tableau Cloud-plats - sidan för ny konfiguration](/tableau/current/sv-se/online/sv-se/Img/saml_config_site3.png)
    
    **Obs!** Det går inte att byta namn på konfigurationer som skapats före januari 2025 (Tableau 2024.3).

Alternativt kan du göra följande i TCM:

1. Logga in i TCM som molnadministratör och välj Inställningar > Autentisering.
2. Markera kryssrutan Aktivera ytterligare en autentiseringsmetod och välj SAML i listrutan Autentisering.
3. Klicka på listrutan Konfiguration (obligatoriskt).

I AD FS gör du följande:

Proceduren nedan exporterar AD FS-metadata som du kommer att importera till Tableau Cloud eller TCM. Du kommer också att se till att metadata är korrekt konfigurerade och kodade för Tableau och verifiera andra AD FS-krav för SAML-konfigurationen.

1. Exportera AD FS Federation-metadata till en XML-fil och ladda sedan ner filen från **https://_<namn på adfs-server>_/federationmetadata/2007-06/FederationMetadata.xml**.
2. Öppna metadatafilen i en textredigerare som Sublime Text eller Notepad++ och kontrollera att den är korrekt kodad som UTF-8 utan BOM.
    
    Om filen visar någon annan kodningstyp, spara den från textredigeraren med rätt kodning.
3. Kontrollera att AD FS använder formulärbaserad autentisering. Inloggningar utförs i ett webbläsarfönster, så du behöver AD FS som standard för denna typ av autentisering.
    
    Redigera **c:\\inetpub\\adfs\\ls\\web.config**, sök efter taggen och flytta raden så att den visas först i listan. Spara filen så att IIS automatiskt kan ladda om den.
    
    **Obs!** Om du inte ser filen **c:\\inetpub\\adfs\\ls\\web.config** installeras och konfigureras inte IIS på din AD FS-server.
4. Konfigurera ytterligare en identifierare för betrodd part i AD FS. Detta gör att ditt system kan arbeta runt alla AD FS problem med SAML-utloggning.
    
    Gör något av följande:
    
    Windows Server 2008 R2:
    
    1. I **AD FS 2.0** högerklickar du på den betrodda part du tidigare skapade för Tableau Cloud eller TCM och klickar på **Properties** (Egenskaper).
    2. På fliken **Identifierare** i rutan för **identifieraren för betrodda parter** anger du **https://<tableauservername>/public/sp/metadata** och klickar sedan på **Lägg till**.
    
    Windows Server 2012 R2:
    
    1. I listan **Relying Party Trusts** (Betrodda parter) i **AD FS Management** (AD FS-hantering) högerklickar du på den betrodda part du tidigare skapade för Tableau Cloud eller TCM och klickar på **Properties** (Egenskaper).
    2. På fliken **Identifierare** i rutan för identifieraren för betrodda parter anger du **https://<tableauservername/public/sp/metadata** och klickar sedan på **Lägg till**.

## Steg 2: Konfigurera SAML i Tableau Cloud eller TCM

Slutför följande procedur när du har sparat SAML-metadatafilen från AD FS enligt beskrivningen i avsnittet ovan.

**För Tableau Cloud**

1. Återgå till sidan Ny konfiguration i Tableau Cloud, under 2\. Ladda upp metadata till Tableau , klicka på knappen Välj en fil och navigerar till den SAML-metadatafil (FederationMetadata.xml) som du exporterade från AD FS. Detta fyller automatiskt i värdena för identitetsleverantörens entitets-ID och URL för enkel inloggning (SSO).
2. Hoppa över 3\. Mappa attribut eftersom du kommer att skapa en anspråksregel i AD FS för att matcha attributnamnen som Tableau Cloud förväntar sig i avsnittet nedan.
3. Under 4\. Välj standard för inbäddning av vyer (valfritt) väljer du den funktion som du vill aktivera när användare får tillgång till inbäddat innehåll.
4. Klicka på knappen Save and Continue.
5. Under 5\. Hämta Tableau Cloud-metadata klickar du på knappen Exportera metadata och sparar Tableau-metadatafilen på datorn.
    
    Som standard är filnamnet **saml\_sp\_metadata.xml**.

**För TCM**

1. Tillbaka i TCM, under 2\. Ladda upp metadata till Tableau , klicka på knappen Välj en fil och navigerar till den SAML-metadatafil (FederationMetadata.xml) som du exporterade från AD FS. Detta fyller automatiskt i värdena för identitetsleverantörens entitets-ID och URL för enkel inloggning (SSO).
2. Hoppa över 3\. Mappa attribut eftersom du kommer att skapa en anspråksregel i AD FS för att matcha attributnamnen som TCM förväntar sig i avsnittet nedan.
3. Klicka på knappen Spara och fortsätt.
4. Under 4\. Hämta Tableau Cloud-metadata klickar du på knappen Exportera metadata och sparar Tableau-metadatafilen på datorn.
    
    Som standard är filnamnet **saml\_sp\_metadata.xml**.

## Steg 3: Konfigurera ”Tableau Cloud\-programmet” i din identitetsprovider

Att konfigurera AD FS att acceptera Tableau Cloud\- eller TCM-inloggningsbegäranden är en flerstegsprocess, som börjar med att importera Tableau Cloud\- eller TCM-metadatafilen till AD FS.

1. Gör något av följande för att öppna guiden **Lägg till tillförlitlig part**:

Windows Server 2008 R2:

1. Välj **Startmeny**\> **till Administrativa verktyg**\> **AD FS 2.0**.
2. I **AD FS 2.0**, under **Betrodda relationer**, högerklickar du på mappen Betrodda parter och klickar sedan på **Lägg till betrodd part**.

Windows Server 2012 R2:

1. Öppna **Server Manager** och klicka sedan på **AD FS Management**på **Verktyg-menyn**.
2. I **AD FS Managment** på **åtgärdsmenyn** klickar du på **Lägg till betrodd part**.

6. I guiden för **Lägg till betrodd part**, klicka på **Start**.
7. På sidan **Välj datakälla** väljer du **Importera data om den betrodda parten från en fil** och klickar sedan på **Bläddra** för att hitta din Tableau Cloud\- eller TCM-metadatafil.
    
    Som standard är filnamnet **saml\_sp\_metadata.xml**.
8. Klicka på **Nästa** och på sidan **Ange visningsnamn** anger du ett namn och en beskrivning för den betrodda parten i rutorna **Visningsnamn** och **Anteckningar**.
9. Klicka på Nästa för att hoppa över sidan **Konfigurera flerfaktorsautentisering nu**.
10. Klicka på Nästa för att hoppa över sidan **Regler för utfärdande av auktorisation**.
11. Klicka på Nästa för att hoppa över sidan **Redo att lägga till förtroende**.
12. På sidan **Slutför** markerar du **dialogrutan Redigera anspråksregler för den betrodda parten när guiden stänger** kryssrutan, klicka sedan på **Stäng**.

Därefter kommer du att arbeta i dialogrutan **Redigera anspråksregler** för att lägga till en regel som säkerställer att kontrollerna som skickats av AD FS matchar de kontroller som Tableau Cloud eller TCM förväntar. Minimikravet för Tableau Cloud eller TCM är ett användarnamn (i e-postadressformat). Men om du inkluderar för- och efternamn utöver e-post kommer användarnamnen som visas i Tableau Cloud eller TCM att vara desamma som i ditt AD-konto.

1. Klicka på **Lägg till regel** i dialogrutan Redigera anspråksregler.
2. På sidan **Välj regeltyp** väljer du **Skicka LDAP-attribut som anspråk** för **Regelmall för anspråk** och klickar sedan på **Nästa**.
3. På sidan **Konfigurera anspråksregel** anger du ett **namn för regeln** som är begriplig för dig.
4. För **Attributlagring** väljer du **Active Directory**, sedan slutför du mappningen enligt nedan och klickar på **Slutför**.

Mappningen är skiftlägeskänslig och kräver exakt stavning, dubbelkontrollera därför dina poster. Tabellen här visar vanliga attribut och mappningar av anspråk. Verifiera attribut med din specifika Active Directory-konfiguration.

**Obs!** Tableau Cloud eller TCM kräver attributet **NameID** i SAML-svaret. Du kan ange andra attribut för att mappa användarnamn i Tableau Cloud eller TCM, men svarsmeddelandet måste innehålla attributet **NameID**.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>LDAP-attribut</th><th>Utgående anspråkstyp</th></tr><tr><td><p>Beroende på AD FS-versionen:</p><p>Användare-huvudnamn<br><i>eller</i><br>e-postadresser</p></td><td><p>&nbsp;</p><p>e-post<br><i>eller</i><br>e-postadress<br></p></td></tr><tr><td>Tilltalsnamn</td><td>firstName</td></tr><tr><td>Efternamn</td><td>lastName</td></tr></tbody></table>

Om du kör AD FS 2016 eller senare måste du lägga till en regel för att gå igenom alla anspråksvärden. Om du kör en äldre version av AD FS, gå till nästa procedur för att exportera AD FS metadata.

1. Klicka på **Lägg till regel**.
2. Under **Regelmall för anspråk** väljer du **Skicka igenom eller Filtrera ett inkommande anspråk.**
3. Ange Windows **under namn** på anspråksregeln.
4. På popup-fönstret **Redigera regel - Windows**:
    - Under **Inkommande anspråk väljer** du **Windows-kontonamn**.
    - Välj **Skicka igenom alla anspråksvärden**.
    - Klicka på **OK**.

Gör följande i Tableau Cloud:

1. Gå tillbaka till Tableau Cloud och under 3\. Mappa attribut på sidan Ny konfiguration fyller du i anspråksvärdena från AD FS i Tableau Cloud.
2. Klicka på knappen Spara och fortsätt.

Alternativt kan du göra följande i TCM:

1. Gå tillbaka till TCM och under 3\. Mappa attribut på sidan Autentisering fyller du i anspråksvärdena från AD FS i TCM.
2. Klicka på knappen Spara och fortsätt.

## Steg 4: Testa SAML-konfigurationen i Tableau Cloud eller TCM

1. I Tableau Cloud eller TCM lägger du till en exempelanvändare i både AD FS och Tableau Cloud eller TCM för att testa SAML-konfigurationen.
    
    - Information om hur du lägger till användare i Tableau Cloud finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
    - Mer information om att lägga till användare i TCM finns i ämnet [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

## Steg 3. Konfigurera Tableau Cloud\-programmet hos identitetsprovidern

Att konfigurera AD FS att acceptera inloggningsförfrågningar från Tableau Cloud är en flerstegsprocess, som börjar med importen av Tableau Cloud\-metadatafilen till AD FS.

1. Gör något av följande för att öppna guiden **Lägg till tillförlitlig part**:

Windows Server 2008 R2:

1. Välj **Startmeny**\> **till Administrativa verktyg**\> **AD FS 2.0**.
2. I **AD FS 2.0**, under **Betrodda relationer**, högerklickar du på mappen Betrodda parter och klickar sedan på **Lägg till betrodd part**.

Windows Server 2012 R2:

1. Öppna **Server Manager** och klicka sedan på **AD FS Management**på **Verktyg-menyn**.
2. I **AD FS Managment** på **åtgärdsmenyn** klickar du på **Lägg till betrodd part**.

6. I guiden för **Lägg till betrodd part**, klicka på **Start**.
7. På sidan **Välj datakälla** väljer du **Importera data om den betrodda parten från en fil** och klickar sedan på **Bläddra** för att leta upp Tableau Cloud\-metadatafilen.
    
    Som standard är filnamnet **saml\_sp\_metadata.xml**.
8. Klicka på **Nästa** och på sidan **Ange visningsnamn** anger du ett namn och en beskrivning för den betrodda parten i rutorna **Visningsnamn** och **Anteckningar**.
9. Klicka på Nästa för att hoppa över sidan **Konfigurera flerfaktorsautentisering nu**.
10. Klicka på Nästa för att hoppa över sidan **Regler för utfärdande av auktorisation**.
11. Klicka på Nästa för att hoppa över sidan **Redo att lägga till förtroende**.
12. På sidan **Slutför** markerar du **dialogrutan Redigera anspråksregler för den betrodda parten när guiden stänger** kryssrutan, klicka sedan på **Stäng**.

Därefter kommer du att arbeta i dialogrutan **Redigera anspråksregler** för att lägga till en regel som säkerställer att kontrollerna som skickats av AD FS matchar de kontroller som Tableau Cloud förväntas. Minimikravet för Tableau Cloud är ett användarnamn (i e-postadressformat). Men om du inkluderar för- och efternamn utöver e-post kommer användarnamnen som visas i Tableau Cloud att vara desamma som i ditt AD-konto.

1. Klicka på Lägg till regel i dialogrutan **Redigera anspråksregler**.
2. På sidan **Välj regeltyp** väljer du **Skicka LDAP-attribut som anspråk** för **Regelmall för anspråk** och klickar sedan på **Nästa**.
3. På sidan **Konfigurera anspråksregel** anger du ett **namn för regeln** som är begriplig för dig.
4. För **Attributlagring** väljer du **Active Directory**, sedan slutför du mappningen enligt nedan och klickar på **Slutför**.

Mappningen är skiftlägeskänslig och kräver exakt stavning, dubbelkontrollera därför dina poster. Tabellen här visar vanliga attribut och mappningar av anspråk. Verifiera attribut med din specifika Active Directory-konfiguration.

**Obs!** Tableau Cloud kräver attributet **NameID** i SAML-svaret. Du kan ange andra attribut för att mappa användarnamn i Tableau Cloud, men svarsmeddelandet måste innehålla attributet **NameID**.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>LDAP-attribut</th><th>Utgående anspråkstyp</th></tr><tr><td><p>Beroende på AD FS-versionen:</p><p>Användare-huvudnamn<br><i>eller</i><br>e-postadresser</p></td><td><p>&nbsp;</p><p>e-post<br><i>eller</i><br>e-postadress<br></p></td></tr><tr><td>Tilltalsnamn</td><td>firstName</td></tr><tr><td>Efternamn</td><td>lastName</td></tr></tbody></table>

Om du kör AD FS 2016 eller senare måste du lägga till en regel för att gå igenom alla anspråksvärden. Om du kör en äldre version av AD FS, gå till nästa procedur för att exportera AD FS metadata.

1. Klicka på **Lägg till regel**.
2. Under **Regelmall för anspråk** väljer du **Skicka igenom eller Filtrera ett inkommande anspråk.**
3. Ange Windows **under namn** på anspråksregeln.
4. På popup-fönstret **Redigera regel - Windows**:
    - Under **Inkommande anspråk väljer** du **Windows-kontonamn**.
    - Välj **Skicka igenom alla anspråksvärden**.
    - Klicka på **OK**.

Gör följande i Tableau Cloud:

1. Gå tillbaka till Tableau Cloud och under 3\. Mappa attribut på sidan Ny konfiguration fyller du i anspråksvärdena från AD FS i Tableau Cloud.
2. Klicka på knappen Spara och fortsätt.

## Steg 4: Testa SAML-konfigurationen i Tableau Cloud

1. I Tableau Cloud lägger du till en exempelanvändare i både AD FS och Tableau Cloud för att testa SAML-konfigurationen. Information om hur du lägger till användare i Tableau Cloud finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
2. Gå tillbaka till sidan Ny konfiguration och under 7\. Testa konfiguration klickar du på knappen Testa konfiguration.

Vi rekommenderar starkt att du testar SAML-konfigurationen för att undvika låsta scenarier. Testa konfigurationen för att säkerställa att du har konfigurerat SAML korrekt innan du ändrar autentiseringstypen för dina användare till SAML. För att kunna testa konfigurationen måste det finnas minst en användare som du kan logga in som redan är tillagd hos identitetsprovidern och som har lagts till i Tableau Cloud eller TCM med SAML-autentiseringstyp konfigurerad.

## Steg 5: Lägg till ytterligare användare till den SAML-aktiverade Tableau Cloud\-platsen

Använd stegen nedan för att lägga till ytterligare användare på platsen. Proceduren som beskrivs i det här avsnittet utförs på sidan Användare i Tableau Cloud.

1. När du har slutfört stegen ovan går du till sidan Användare från den vänstra rutan.
2. Följ proceduren som beskrivs i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm). Du kan också lägga till användare med hjälp av en .csv-fil genom att följa proceduren som beskrivs i [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm).

Vi rekommenderar starkt att du testar SAML-konfigurationen för att undvika låsta scenarier. Testa konfigurationen för att säkerställa att du har konfigurerat SAML korrekt innan du ändrar autentiseringstypen för dina användare till SAML. För att kunna testa konfigurationen måste det finnas minst en användare som du kan logga in som redan är tillagd hos identitetsprovidern och som har lagts till i Tableau Cloud eller TCM med SAML-autentiseringstyp konfigurerad.

## Steg 5: Lägg till ytterligare användare till den SAML-aktiverade Tableau Cloud\-platsen eller TCM

Använd stegen nedan för att lägga till ytterligare användare på platsen. Stegen som beskrivs i det här avsnittet utförs på Tableau Clouds eller TCM:s sida Användare.

1. När du har slutfört stegen ovan går du till sidan Användare från den vänstra rutan.
2. Följ proceduren som beskrivs i något av följande ämnen:
    
    - För Tableau Cloud, se ämnet [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm). Du kan också lägga till användare med hjälp av en .csv-fil genom att följa proceduren som beskrivs i [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm).
    - För TCM läser du [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm). Du kan även lägga till användare med hjälp av en .csv-fil genom att följa proceduren som beskrivs i avsnittet [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm##bulk-import-users) i samma ämne.

## Ytterligare krav för och tips om SAML-stöd med AD FS

- När du har konfigurerat SAML-integrering mellan AD FS och Tableau Cloud eller TCM måste du uppdatera Tableau för att spegla de specifika användarändringar du gör i Active Directory. Till exempel lägga till eller ta bort användare.
    
    Du kan lägga till användare automatiskt eller manuellt:
    
    - **Så här lägger du till användare automatiskt:** Skapa ett skript (med PowerShell, Python eller en kommandofil) för att skicka AD-ändringarna till Tableau Cloud eller TCM. Skriptet kan använda [tabcmd](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm) eller [Tableau REST API](https://help.tableau.com/current/online/sv-se/dev_resources.htm) för att interagera med Tableau Cloud. Skriptet kan använda [Tableau Cloud Manager REST API](https://help.tableau.com/current/online/sv-se/dev_resources.htm) för att interagera med TCM.
    - **Så här lägger du till användare manuellt:** Logga in på Tableau Cloud\- eller TCM-användargränssnittet, gå till sidan Användare, klicka på Lägg till användare, välj Lägg till användare per efternamn och ange användarnas användarnamn eller ladda upp en .csv-fil som innehåller deras information.
    
    **Obs!** Om du vill ta bort en användare men behålla innehållet de äger ska du byta ägare till innehållet innan du tar bort användaren. Om du tar bort en användare raderas också innehåll som den äger.
- I Tableau Cloud eller TCM är en användares användarnamn användarens unika identifierare. Som beskrivs i stegen för att konfigurera AD FS att acceptera inloggningsbegäranden från Tableau Cloud eller TCM, så måste en användares användarnamn i Tableau Cloud eller TCM matcha användarnamnet som lagras i AD.
- I [Steg 3: Konfigurera ”Tableau Cloud-programmet” i din identitetsprovider](#idp) lade du till en anspråksregel i AD FS för att matcha förnamns-, efternamns- och användarnamnsattribut mellan AD FS och Tableau Cloud. Alternativt kan du använda steg **3\. Mappa attribut** i Tableau Cloud för att göra detsamma.