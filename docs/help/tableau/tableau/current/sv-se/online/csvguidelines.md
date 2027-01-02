---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ede45c97512acf3898c2d7bfbab6f6f6e206c11a30266e143e69895586d5e6fb
title: Riktlinjer för import av CSV-fil
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/csvguidelines.md
canonical_url: https://help.tableau.com/current/online/sv-se/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e024a12abd0437ee4befc00a8455bf332d794f5b0158e9128440c6d47cf154a0
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[Hoppa till huvudinnehåll](#main-content)

# Riktlinjer för import av CSV-fil

Du kan lägga till flera användare samtidigt genom att skapa en fil med kommaavgränsade värden (CSV) med användarinformation och sedan importera filen. Du kan inkludera attribut i CSV-filen, till exempel licensnivå och publiceringsåtkomst, som ska gälla för användarna samtidigt som du importerar dem.

Det här ämnet omfattar informationen i själva CSV-filen. Om du vill importera användare med CSV-filen kan du:

- Använda sidan för platsadministration. Mer information finns i [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm).
- Använda verktyget `tabcmd`. Mer information finns i [createsiteusers filnamn.csv](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894).
- Använda Tableau Cloud Manager. Mer information finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

## Krav för CSV-filformat

CSV-filen för att importera användare har följande formateringskrav:

- Inga kolumnrubriker. Tableau Cloud förutsätter att varje rad i filen representerar en användare.
- UTF-8-format med BOM (Byte Order Mark) stöds endast vid import till platser. Om du importerar till Tableau Cloud Manager ska du använda UTF-8-format och ta bort eventuella BOM från filerna.
    - Teckenkodningar som BIG-5 måste konverteras till UTF-8. Du kan göra detta genom att öppna filen i en texteditor och använda kommandot Spara som.
    - Om tecknet `@` förekommer i fältet **användarnamn** för något annat än en domänavgränsare måste det ha hexadecimalt format: `\0x40`. Till exempel bör `user@fremont@mycompany.com` vara `user\0x40fremont@mycompany.com`.

## Nödvändig kolumnstruktur i CSV-filen

Filen får inte innehålla någon rubrikrad. Alla kolumner behöver inte fyllas i, men den nödvändiga kolumnstrukturen måste bevaras genom att alla förväntade kommaavgränsare inkluderas.

Kolumnstrukturen varierar beroende på produkt och importverktyg. Se till att du använder rätt struktur för den aktuella miljön:

- **Tableau Cloud:** användarnamn, lösenord, visningsnamn, licensnivå, administratörsnivå, publiceringskapacitet, e-postadress
- **Tableau Cloud med Tableau Cloud Manager (TCM):** klient- eller plats-URI, användarnamn, lösenord, visningsnamn, licensnivå, administratörsnivå, publiceringskapacitet, e-postadress, autentiseringstyp
- **Tableau Server:** användarnamn, lösenord, visningsnamn, licensnivå, administratörsnivå, publiceringskapacitet, e-postadress
- **Tableau Server med identitetspooler:** användarnamn, lösenord, visningsnamn, licensnivå, administratörsnivå, publiceringskapacitet, e-postadress, namn på identitetspool, identifierare

Avsnittet med kolumninformation nedan innehåller mer information om möjliga värden för varje kolumn.

> [!WARNING]
> 
> **Viktigt:** Kolumnernas ordning är betydelsefull. Den första kolumnen behandlas som användarnamn, den andra som lösenord, den tredje som visningsnamn och så vidare, oavsett innehållet i kolumnerna. Om du utelämnar värden för ett fält måste du ändå inkludera fältets kommaseparator.

## Kolumninformation för Tableau Cloud CSV

Om CSV-filen endast innehåller användarnamnsvärden (e-postadresser) kommer användarna att få en e-postinbjudan till platsen. Användarna kan gå med på platsen för att skapa sina konton, men kontona förblir olicensierade tills en administratör konfigurerar kontona (visningsnamn, licensnivå och så vidare). En användares e-postadress kan visas med en inledande punkt på platsen (t.ex. `.user@domain.com`) fram tills att användaren loggar in för första gången.

Kolumnstruktur för CSV-filen: _username, password, display name, license level, administrator level, publishing capability, email address_

### Kolumninformation

Alla kolumner som lämnas tomma måste ändå avgränsas med kommatecken för att bevara kolumnstrukturen.

**Username:** _obligatoriskt_. Användarens e-postadress.

**Password**: _ignoreras_. Enligt praxis bör du lämna den här kolumnen tom.

- Nya användare måste välja ett lösenord och ett visningsnamn första gången de loggar in på Tableau Cloud. Om en användare redan har ett Tableau-konto kan det hända att de redan har ett lösenord.

**Display name**: _ignoreras_. Enligt praxis bör du lämna den här kolumnen tom.

**License level:** Värdet kan vara **Creator**, **Explorer**, **Viewer** eller **Unlicensed**. Om detta lämnas tomt blir licensnivån Unlicensed.

**Administrator level**: Värdet kan vara **Site** eller **None**. Om detta lämnas tomt blir administratörsnivån None.

- Site = platsadministratör, None = Inte administratör.
- **Obs!** Cloud är bara ett relevant värde när du använder Tableau Cloud Manager. Mer information finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

**Publishing capability**: Värdet kan vara **Yes/True/1** eller **No/False/0**. Om detta lämnas tomt blir publiceringskapaciteten False.

- Om licensnivån är Creator måste publiceringskapaciteten vara Yes/True/1.
- Om licensnivån är Explorer är värdet för publiceringskapacitet det som skiljer platsrollen Explorer (kan publicera) från platsrollen Explorer.
- Om licensnivån är Viewer eller Unlicensed kan användaren inte publicera oavsett värdet i den här kolumnen.

**Email address:** Från och med juli 2025 (Tableau 2025.2) kan du ange en e-postadress om den skiljer sig från användarnamnet. E-postadresser används endast i meddelandesyfte. Om inget e-postadressvärde anges använder Tableau Cloud värdet i det obligatoriska användarnamnsfältet som mottagare. Av säkerhetsskäl går det bara att ange e-postadresser för användare som är endast är medlemmar på en enda plats.  

### Autentiseringstyp utan TCM

Om du inte använder Tableau Cloud Manager kan du bara ställa in en enda standardautentiseringstyp under uppladdningen. Du kan ändra autentiseringstyp för enskilda användare efteråt.

- När du laddar upp en CSV-fil direkt till Tableau Cloud kan du ange autentiseringstyp vid importen, så gäller den typen för alla importerade användare.
- När du använder `tabcmd` för att importera användare ställer du in autentiseringstyp och platsroll för alla användare i CSV-filen under uppladdningen. Mer information finns i [createsiteusers filnamn.csv](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894).

Om du vill ställa in en specifik autentiseringstyp per användare vid uppladdningen måste du använda Tableau Cloud Manager. Mer information finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

### Exempel på CSV-struktur för Tableau Cloud

> [!TIP]
> 
> **Tips**: Kom ihåg att strukturen är `username, password, display name, license level, administrator level, publishing capability, email address`, utan något mellan kommatecknen när en kolumn lämnas tom.

Följande exempel visar en användare som är beviljad platsrollen Explorer (kan publicera), inte kommer att vara platsadministratör och kommer att kunna publicera i projekt där användaren har rätt innehållsbehörighet.

user1@domain.com,,,Explorer,None,true,user1@domain2.com

Genom att ändra kolumnen på administratörsnivå kan du importera följande användare som platsadministratör med platsrollen Platsadministratör – Explorer

adminuser@domain.com,,,Explorer,Site,true,adminuser@domain2.com

## Kolumninformation för CSV i TCM

Om CSV-filen endast innehåller användarnamnsvärden (e-postadresser) kommer användarna att få en e-postinbjudan till platsen. Användarna kan gå med på platsen för att skapa sina konton, men kontona förblir olicensierade tills en administratör konfigurerar kontona (visningsnamn, licensnivå och så vidare).

Tänk på att kolumner som lämnas tomma ändå måste avgränsas med kommatecken för att bevara kolumnstrukturen.

Kolumnstruktur för CSV-filen: `tenant or site URI, username, password, display name, license level, administrator level, publishing capability, authentication type`

### Kolumninformation

**Tenant or site URI:** Den enhetliga resursidentifieraren för klienten eller platsen.

**Username:** _obligatoriskt_. Användarens e-postadress.

**Password**: _ignoreras_. Enligt praxis bör du lämna den här kolumnen tom.

- Nya användare måste välja ett lösenord och ett visningsnamn första gången de loggar in på Tableau Cloud. Om en användare redan har ett Tableau-konto kan det hända att de redan har ett lösenord.

**Display name**: _ignoreras_. Enligt praxis bör du lämna den här kolumnen tom.

**License level:** Värdet kan vara **Creator**, **Explorer**, **Viewer** eller **Unlicensed** för platsen. Om detta lämnas tomt blir licensnivån Unlicensed.

**Administrator level:** Värdet kan vara **Site**, **Cloud** eller **None**. Om detta lämnas tomt blir administratörsnivån None.

- Site = platsadministratör, None = Inte administratör, Cloud = molnadministratör.

**Publishing capability:** Värdet kan vara **True** eller **False** för platsen. Om detta lämnas tomt blir publiceringskapaciteten False.

- Om licensnivån är Creator måste publiceringskapaciteten vara True.
- Om licensnivån är Explorer är värdet för publiceringskapacitet det som skiljer platsrollen Explorer (kan publicera) från platsrollen Explorer.
- Om licensnivån är Viewer eller Unlicensed kan användaren inte publicera oavsett värdet i den här kolumnen.

**Authentication type:** Användarens autentiseringstyp för åtkomst till en klient eller plats. Värdet kan vara **Google**, **OpenID**, **Salesforce**, **SAML**, **TableauIDWithMFA** eller **STANDARD**.

### Exempelstruktur för CSV i TCM

> [!TIP]
> 
> **Tips**: Kom ihåg att strukturen är `tenant or site URI, username, password, display name, license level, administrator level, publishing capability, authentication type`, utan något mellan kommatecknen när en kolumn lämnas tom.

Följande exempel visar en användare som tilldelas rollen som molnadministratör i Tableau Cloud Manager och autentiserar med Tableau med flerfaktorautentisering.

TCM,cloudadminuser@domain.com,,,,Cloud,,TableauIDWithMFA

Genom att ändra autentiseringskolumnen kan du importera följande användare med en alternativ autentiseringstyp om den är konfigurerad i Tableau Cloud Manager-inställningarna.

TCM,cloudadminuser@domain.com,,,,Cloud,,Salesforce

I följande exempel kan du importera användaren med platsrollen Explorer (kan publicera) med Tableau med flerfaktorsautentisering.

MySite,user1@domain.com,,,Explorer,None,True,TableauIDWithMFA

## CSV-inställningar och platsroller

Inställningarna för licensnivå, administratör och publicering för en användare avgör hur dennes platsroll ställs in under importprocessen. Nedan ser du hur platsroller ska registreras i CSV-filen.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 30%;"><col style="width: 20%;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Platsroll</td><td style="font-weight: bold;">License level</td><td style="font-weight: bold;">Administrator level</td><td style="font-weight: bold;">Publishing capability</td></tr><tr><td><p><b>Molnadministratör</b></p><p><i>Den här rollen är bara giltig om du importerar användare när du är inloggad på Tableau Cloud Manager (det vill säga inte är inloggad på en specifik plats).</i></p></td><td>Olicensierad</td><td>Cloud</td><td>Falskt</td></tr><tr><td><p><b>Platsadministratör – Creator</b> eller <b>Platsadministratör – Explorer</b></p><p><i>De här rollerna är bara giltiga om du importerar användare när du är inloggad på en specifik plats.</i></p></td><td>Creator eller Explorer</td><td>Plats</td><td>Sant</td></tr><tr><td><b>Creator</b></td><td>Creator</td><td>None</td><td>Sant</td></tr><tr><td><b>Explorer (kan publicera)</b></td><td>Explorer</td><td>None</td><td>Sant</td></tr><tr><td><b>Explorer</b></td><td>Explorer</td><td>None</td><td>Falskt</td></tr><tr><td><b>Viewer</b></td><td>Viewer</td><td>None</td><td>Falskt</td></tr><tr><td><b>Olicensierad</b></td><td>Olicensierad</td><td>None</td><td>Falskt</td></tr></tbody></table>