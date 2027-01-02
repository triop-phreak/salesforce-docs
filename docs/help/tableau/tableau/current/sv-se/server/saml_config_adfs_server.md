---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 288b1453a37ca3fa08f433849345c7a5f70b16542219b8ada84d8dcf93800802
title: Konfigurera SAML med AD FS på Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/saml_config_adfs_server.md
canonical_url: https://help.tableau.com/current/server/sv-se/saml_config_adfs_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5ebc17b6dc1b4aa9571f17b5e087f7703dbbca7648a5fb0a6879d1b287a7d4a
description: Configure AD FS as a SAML identity provider for Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SAML med AD FS på Tableau Server

Du kan konfigurera Active Directory Federation Services (AD FS) som en SAML-identitetsleverantör och lägga till Tableau Server i dina program med stöd för enkel inloggning. När du integrerar AD FS med SAML och Tableau Server kan dina användare logga in på Tableau Server med sina standardautentiseringsuppgifter för nätverket.

## Förutsättningar

Din miljö måste ha följande innan du kan konfigurera Tableau Server och SAML med AD FS:

- En server som kör Microsoft Windows Server 2008 R2 (eller senare) med AD FS 2.0 (eller senare) och som har IIS installerat.
- Vi rekommenderar att du säkrar din AD FS-server (med exempelvis en omvänd proxy). När din AD FS-server är tillgänglig utanför din brandvägg kan Tableau omdirigera användare till inloggningssidan som AD FS är värd för.
- SSL-certifikat krypteras med SHA-2-kryptering (256 eller 512 bitar) och uppfyller extrakraven som anges i följande avsnitt:
    
    - [Krav på SSL-certifikat](https://help.tableau.com/current/server/sv-se/ssl_config.htm#cert-req)
    - SAML [Krav på certifikat och identitetsleverantör (IdP)](https://help.tableau.com/current/server/sv-se/saml_requ.htm#Certific)

## Steg 1: Verifiera SSL-anslutningen till AD FS

AD FS kräver en SSL-anslutning. Om du inte har gjort det ännu slutför du stegen i [Konfigurera SSL för extern HTTP-trafik till och från Tableau Server](https://help.tableau.com/current/server/sv-se/ssl_config.htm) med ett certifikat som uppfyller kraven ovan.

Alternativt, om Tableau Server har konfigurerats för att fungera med en omvänd proxy eller belastningsutjämnare där SSL avslutas (kallas vanligen SSL-avlastning), behöver du inte konfigurera extern SSL.

## Steg 2: Konfigurera SAML på Tableau Server

Utför stegen i [Konfigurera serveromfattande SAML](https://help.tableau.com/current/server/sv-se/config_saml.htm) genom att hämta Tableau Server-metadata till en XML-fil. Kom sedan tillbaka hit och återvänd till nästa avsnitt.

## Steg 3: Konfigurera AD FS för att acceptera inloggningsförfrågningar från Tableau Server

**Obs!** Dessa steg återspeglar ett tredjepartsprogram och kan ändras utan vår vetskap.

Att konfigurera AD FS att acceptera Tableau Serverinloggningsförfrågningar är en flerstegsprocess, som börjar med att Tableau Server importera XML-metadatafilen till AD FS.

1. Gör något av följande för att öppna guiden **Lägg till tillförlitlig part**:

Windows Server 2008 R2:

1. Välj **Startmeny**\> **till Administrativa verktyg**\> **AD FS 2.0**.
2. I **AD FS 2.0**, under **Betrodda relationer**, högerklickar du på mappen Betrodda parter och klickar sedan på **Lägg till betrodd part**.

Windows Server 2012 R2:

1. Öppna **Server Manager** och klicka sedan på **AD FS Management**på **Verktyg-menyn**.
2. I **AD FS Managment** på **åtgärdsmenyn** klickar du på **Lägg till betrodd part**.

6. I guiden för **Lägg till betrodd part**, klicka på **Start**.
7. På sidan **Välj datakälla** väljer du **Importera data om den betrodda parten från en fil** och klickar sedan på **Bläddra** för att Tableau Server hitta din XML-metadatafil. Som standard heter den här filen **samlspmetadata.xml**.
8. Klicka på **Nästa** och på sidan **Ange visningsnamn** anger du ett namn och en beskrivning för den betrodda parten i rutorna **Visningsnamn** och **Anteckningar**.
9. Klicka på Nästa för att hoppa över sidan **Konfigurera flerfaktorsautentisering nu**.
10. Klicka på Nästa för att hoppa över sidan **Regler för utfärdande av auktorisation**.
11. Klicka på Nästa för att hoppa över sidan **Redo att lägga till förtroende**.
12. På sidan **Slutför** markerar du **dialogrutan Redigera anspråksregler för den betrodda parten när guiden stänger** kryssrutan, klicka sedan på **Stäng**.

Därefter kommer du att arbeta i dialogrutan **Redigera anspråksregler** för att lägga till en regel som säkerställer att kontrollerna som skickats av AD FS matchar de kontroller som Tableau Server förväntas. Tableau ServerBehöver minst en e-postadress. Men om du inkluderar för- och efternamn utöver e-post kommer användarnamnen som visas i Tableau Server att vara desamma som i ditt AD-konto.

1. Klicka på Lägg till regel i dialogrutan **Redigera anspråksregler**.
2. På sidan **Välj regeltyp** väljer du **Skicka LDAP-attribut som anspråk** för **Regelmall för anspråk** och klickar sedan på **Nästa**.
3. På sidan **Konfigurera anspråksregel** anger du ett **namn för regeln** som är begriplig för dig.
4. För **Attributlagring** väljer du **Active Directory**, sedan slutför du mappningen enligt nedan och klickar på **Slutför**.

Mappningen är skiftlägeskänslig och kräver exakt stavning, dubbelkontrollera därför dina poster. Tabellen här visar vanliga attribut och mappningar av anspråk. Verifiera attribut med din specifika Active Directory-konfiguration.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>LDAP-attribut</th><th>Utgående anspråkstyp</th></tr><tr><td>SAM-kontonamn</td><td>Namn-ID</td></tr><tr><td>SAM-kontonamn</td><td>användarnamn</td></tr><tr><td>Tilltalsnamn</td><td>firstName</td></tr><tr><td>Efternamn</td><td>lastName</td></tr></tbody></table>

Om du kör AD FS 2016 eller senare måste du lägga till en regel för att gå igenom alla anspråksvärden. Om du kör en äldre version av AD FS, gå till nästa procedur för att exportera AD FS metadata.

1. Klicka på **Lägg till regel**.
2. Under **Regelmall för anspråk** väljer du **Skicka igenom eller Filtrera ett inkommande anspråk.**
3. Ange Windows **under namn** på anspråksregeln.
4. På popup-fönstret **Redigera regel - Windows**:
    - Under **Inkommande anspråk väljer** du **Windows-kontonamn**.
    - Välj **Skicka igenom alla anspråksvärden**.
    - Klicka på **OK**.

Nu exporterar du AD FS metadata som du importerar till Tableau Server senare. Du kommer också att se till att metadata är konfigurerade och kodade korrekt för Tableau Server, och verifiera andra AD FS-krav för din SAML-konfiguration.

1. Exportera AD FS Federation-metadata till en XML-fil och ladda sedan ner filen från **https://_<namn på adfs-server>_/federationmetadata/2007-06/FederationMetadata.xml**.
2. Öppna metadatafilen i en textredigerare som Sublime Text eller Notepad++ och kontrollera att den är korrekt kodad som UTF-8 utan BOM.
    
    Om filen visar någon annan kodningstyp, spara den från textredigeraren med rätt kodning.
3. Kontrollera att AD FS använder formulärbaserad autentisering. Inloggningar utförs i ett webbläsarfönster, så du behöver AD FS som standard för denna typ av autentisering.
    
    Redigera **c:\\inetpub\\adfs\\ls\\web.config**, sök efter taggen och flytta raden så att den visas först i listan. Spara filen så att IIS automatiskt kan ladda om den.
    
    **Obs!** Om du inte ser filen **c:\\inetpub\\adfs\\ls\\web.config** installeras och konfigureras inte IIS på din AD FS-server.
4. (Valfritt) Detta steg krävs endast om AD FS är konfigurerat som en IDP för platsspecifik SAML. (Valfritt) Detta steg krävs endast om AD FS är konfigurerat som en IDP för serveromfattande SAML.
    
    Konfigurera ytterligare en identifierare för betrodd part i AD FS. Detta gör att ditt system kan arbeta runt alla AD FS problem med SAML-utloggning.
    
    Gör något av följande:
    
    Windows Server 2008 R2:
    
    1. I **AD FS 2.0** högerklickar du på den betrodda part du skapat för Tableau Server tidigare och klickar på **Egenskaper**.
    2. På fliken **Identifierare** i rutan för **identifieraren för betrodda parter** anger du **https://<tableauservername>/public/sp/metadata** och klickar sedan på **Lägg till**.
    
    Windows Server 2012 R2:
    
    1. I **AD FS 2.0-hanteraren,** i listan över Betrodda parter, högerklicka på den betrodda part som skapades för Tableau Server tidigare och klicka på **Egenskaper**.
    2. På fliken **Identifierare** i rutan för identifieraren för betrodda parter anger du **https://<tableauservername/public/sp/metadata** och klickar sedan på **Lägg till**.
    
    **Obs!** AD FS kan användas med Tableau Server för en enda betrodd part till samma instans. AD FS kan inte användas för flera betrodda parter till samma instans, till exempel SAML-platser med flera platser eller serveromfattande och platsspecifika SAML-konfigurationer.

## Steg 4: Förse Tableau Server med AD FS-metadata

1. Gå tillbaka till TSM-webbanvändargränssnittet och gå till fliken Konfiguration > Användaridentitet och åtkomst > fliken Autentiseringsmetod.
2. I steg 4 i SAML-konfigurationsfönstret anger du platsen för XML-filen du exporterade från AD FS och väljer Ladda upp.
    
    ![Skärmdump som visar det område i TMS-användargränssnittet där du laddar upp SAML-metadata för identitetsleverantören](/tableau/current/sv-se/server/sv-se/Img/saml_config_upload_idp_metadata.png)
3. Slutför återstående steg (matchande påståenden och ange åtkomst till klienttyper) enligt avsnittet [Konfigurera serveromfattande SAML](https://help.tableau.com/current/server/sv-se/config_saml.htm).
4. Spara och tillämpa ändringarna.
5. Utför följande steg om det inte är första gången du konfigurerar SAML:
    
    1. Stoppa Tableau Server, öppna kommandoradsgränssnittet för TSM och kör följande kommandon:
        
        `tsm configuration set -k wgserver.saml.sha256 -v true`
        
        `tsm authentication saml configure -a -1`
    2. Använd ändringarna:
        
        `tsm pending-changes apply`
        
        Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).