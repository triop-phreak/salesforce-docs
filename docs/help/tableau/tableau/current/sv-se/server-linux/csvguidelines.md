---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1917842296f8dc17a7a7c59d2ade599207d143092c854388bc1febc0a8cbeeff
title: Riktlinjer för import av CSV-fil
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/csvguidelines.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcc1c92503aa984b3013cb0d63a5d982ed92da9248c58722d70eb1ff030d543a
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[Hoppa till huvudinnehåll](#main-content)

# Riktlinjer för import av CSV-fil

Du kan lägga till flera användare samtidigt genom att skapa en fil med kommaavgränsade värden (CSV) med användarinformation och sedan importera filen. Du kan inkludera attribut i CSV-filen, till exempel licensnivå och publiceringsåtkomst, som ska gälla för användarna samtidigt som du importerar dem.

Det här ämnet omfattar informationen i själva CSV-filen. Om du vill importera användare med CSV-filen kan du:

- Använda sidorna för server- eller platsadministration. Mer information finns i [Importera användare](https://help.tableau.com/current/server-linux/sv-se/users_import.htm).
- Använda verktyget `tabcmd`. Mer information finns i [createsiteusers filnamn.csv](https://help.tableau.com/current/server-linux/sv-se/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894).

Du kan importera användare på plats- eller servernivå. Om du importerar användare till servern (inte till en specifik plats) tilldelas användarna inte till en plats och importeras som olicensierade.

**Obs!** Om inget annat anges gäller riktlinjerna i detta ämne för Tableau Server, konfigurerat med eller utan [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm).

## Krav för CSV-filformat

CSV-filen för att importera användare har följande formateringskrav:

- Inga kolumnrubriker. Tableau Server förutsätter att varje rad i filen representerar en användare.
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

## Kolumninformation för Tableau Server

**Obs!** Om du inte är inloggad på en specifik plats och importerar användare på servernivå kan du endast tilldela platsrollerna Serveradministratör och Unlicensed.

Kolumnstruktur för CSV-filen: `username, password, display name, license level, admin level, publishing capability, email address`

### Kolumninformation 

**Username:** _obligatoriskt_. Användarens namn.

- Om servern är konfigurerad att använda Active Directory måste detta värde matcha en användare som definierats i Active Directory. Om användarnamnet inte är unikt för alla domäner inkluderar du domänen som en del av användarnamnet (till exempel `example\Adam` eller `adam@example`).
- Garantera följande om användare läggs till i en [identitetspool](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm):

- Se till att använda värdet AD sAMAccountName för användarnamn om en användare läggs till i en identitetspool och använder AD som identitetsregister.
- Se till att använda värdet LDAP username för användarnamn om en användare läggs till i en identitetspool och använder LDAP som identitetsregister.

**Password:** användarens lösenord. Om den här kolumnen krävs eller inte beror på serverkonfigurationen:

- Lokal autentisering: _Obligatoriskt_. Tillämpningen av det obligatoriska lösenordsfältet startade i Tableau Server 2024.2. Mer information finns i kunskapsartikeln [Oväntat "errorCode=134" inträffar när man försöker lägga till användare via tabcmd i Tableau Server 2024.2](https://help.salesforce.com/s/articleView?id=002277940&type=1).
- Active Directory: _Ignoreras_. Enligt praxis bör du lämna den här kolumnen tom.

**Display name:** Visningsnamnet är en del av den information som används för att identifiera en användare på servern. Om den här kolumnen används eller inte beror på serverkonfigurationen:

- Lokal autentisering: Om användarens visningsnamn redan används uppdaterar Tableau Server den befintliga användarinformationen med inställningarna i CSV-filen.
- Active Directory: _Ignoreras_. Enligt praxis bör du lämna den här kolumnen tom.

**License level:** Värdet kan vara **Creator**, **Explorer**, **Viewer** eller **Unlicensed**.

- Om licensnivån är Creator måste publiceringskapaciteten vara Yes/True/1.
- Om du har en användarbaserad serverinstallation och tillägg av användare skulle överstiga det antal användare som licensen medger, så läggs användarna till som olicensierade användare.
- Om du använder `tabcmd` och anger licensen, men import av användare skulle överskrida licensgränserna, importeras användarna som olicensierade användare.

**Administrator level**: Värdet kan vara **System**, **Site** eller **None** och avgör om användaren importeras som administratör.

- System = serveradministratör, Site = platsadministratör, None = Inte administratör.
- Om du inte är inloggad på en specifik plats och importerar användare på servernivå kan du endast tilldela Serveradministratör och Unlicensed.
- Om du använder webbgränssnittet för att importera användare kan du bara ange administratörens platsroll till System om du importerar filen på servernivå (Alla platser). Om du är inloggad på en specifik plats, och om administratörskolumnen för en användare i CSV-filen är inställd på System, importerar Tableau Server användaren som en platsadministratör.

**Publishing capability**: Värdet kan vara **Yes/True/1** eller **No/False/0**. Om du använder webbgränssnittet används publiceringskapaciteten bara om du importerar medan du är inloggad på en viss plats.

- Om licensnivån är Creator måste publiceringskapaciteten vara Yes/True/1.
- Om licensnivån är Explorer är värdet för publiceringskapacitet det som skiljer platsrollen Explorer (kan publicera) från platsrollen Explorer.
- Om licensnivån är Viewer eller Unlicensed kan användaren inte publicera oavsett värdet i den här kolumnen.

**Email address**: E-postadressen är en del av den information som används för att identifiera en användare på servern. Om e-postadressen redan används uppdaterar Tableau Server den befintliga användarinformationen med inställningarna i CSV-filen.

Alla kolumner som lämnas tomma måste ändå avgränsas med kommatecken för att bevara kolumnstrukturen.

### Identitetspooler

Om du lägger till användare i en identitetspool behövs följande kolumner utöver standardkolumnerna:

Kolumnstruktur för CSV-filen: `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`

Ytterligare information om kolumner:

**Identitetspoolens namn:** Namnet på identitetspoolen där användaren ska läggas till. Om användare läggs till i en identitetspool och dess namn inte anges, läggs användare till i den initiala poolen (TSM-konfigurerad). Denna är den uppsättning användare som tilldelades i TSM under konfigurationen av Tableau Server.

**Identifierare:** Identifieraren för användaren som ska läggas till. Identifierare används endast för identitetsmatchning. Se [Användarnamn och identifierare i Tableau](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm#usernames_identifiers) för mer information.

- Lokal autentisering: _Valfritt_
- Active Directory eller LDAP: _Obligatoriskt_

#### Lägga till flera användare samtidigt med identitetspooler

Du kan använda CSV-importprocessen för följande:

- Lägga till flera användare samtidigt i ytterligare identitetspooler. **Obs!** Du kan inte använda CSV-importprocessen för att ersätta en identitetspool som en användare redan tillhör med en annan identitetspool. Om du lägger till en befintlig användare med ett annat identitetspoolvärde läggs denne till i den ytterligare identitetspoolen.
- Lägga till identifierare för användare som inte redan har dem. **Obs!** Om du lägger till en annan identifierare för en användare i samma pool ersätter den inte den befintliga identifieraren för den användaren. I stället skapas en ny identifieringspost för den användaren.

### Exempel på CSV-import för Tableau Server

> [!TIP]
> 
> **Tips**: Kom ihåg att strukturen är: `username, password, display name, license level, admin level, publishing capability, email address`.

Följande exempel visar en CSV-fil som innehåller information för flera användare.

henryw,henrypassword,Henry Wilson,Creator,None,yes,henryw@example.com  
freds,fredpassword,Fred Suzuki,Viewer,None,no,freds@example.com  
alanw,alanpassword,Alan Wang,Explorer,Site,yes,alanw@example.com  
michellek,michellepassword,Michelle Kim,Creator,System,yes,michellek@example.com

- Om du importerar den här filen medan du hanterar en plats läggs fyra användare till på den platsen. Inställningen `Administrator` för användaren Michelle är `System`. Eftersom du importerar användarna till en plats tilldelas Michelle rollen Platsadministratör – Creator av Tableau Server. Tre av användarna får publicera.
- Om du importerar den här filen medan du hanterar servern läggs fyra användare till på servern, men de läggs inte till på någon plats. Endast en användare importeras som serveradministratör. Resten är inställda på Unlicensede.

#### Exempel på identitetspooler

> [!TIP]
> 
> **Tips**: Kom ihåg att strukturen är: `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`.

Följande exempel visar en CSV-fil som innehåller information för två användare som har lagts till i en identitetspool.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors,fsuzuki

Följande exempel visar en CSV-fil som innehåller information för två användare som har lagts till i en ytterligare identitetspool.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors 2,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors 2,fsuzuki

Följande exempel visar en CSV-fil som innehåller information för två användare som inte har några befintliga identifierare.

janes,janepassword,Jane Smith,Viewer,None,yes,jsmith@myco.com,General Contractors,jwang  
laurar,laurapassword,Laura Rodriguez,Creator,None,no,lrodriguez@myco.com,General Contractors,jrodriguez

### Förbättra prestandan för stora CSV-filer som skickas genom tabcmd

**Obs!** Dessa inställningar gäller för Tableau Server version 2022.1 och tidigare. Sök- och indextjänsten de påverkar blev inaktuell från och med version 2022.3 och har fasats ut (tagits bort helt) i 2023.3.

En serveradministratör kan aktivera serverinställningar som hjälper till att förbättra prestandan för import av stora CSV-filer via tabcmd-kommandon. Du kan göra detta med kommandot `tsm configuration set` med följande alternativ:

- `vizportal.csv_user_mgmt.index_site_users`
- `vizportal.csv_user_mgmt.bulk_index_users`
- `searchserver.index.bulk_query_user_groups`

I huvudsak indexerar dessa alternativ användare efter att CSV-filen har bearbetats, istället för att göra detta individuellt när användarna läggs till i serverns databas. Detta minskar antalet anrop till databasen och det minne som krävs för att bearbeta filen. Dessa `tsm configuration set`\-alternativ gäller för `removeusers`\-kommandona `tabcmd createsiteusers` `deletesiteusers` och `addusers`.

För beskrivningar av dessa inställningar, se [Alternativ för tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm).

## CSV-inställningar och platsroller

Inställningarna för licensnivå, administratör och publicering för en användare avgör hur dennes platsroll ställs in under importprocessen. Nedan ser du hur platsroller ska registreras i CSV-filen.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 30%;"><col style="width: 20%;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Platsroll</td><td style="font-weight: bold;">License level</td><td style="font-weight: bold;">Administrator level</td><td style="font-weight: bold;">Publishing capability</td></tr><tr><td><p><b>Serveradministratör </b></p><p><i>Den här rollen är bara giltig om du importerar användare medan du hanterar servern (det vill säga inte är inloggad på en specifik plats). </i></p></td><td>Alla, men platsrollen Serveradministratör kräver alltid en Creator-licens om en sådan finns. Om det inte finns någon Creator-licens, se <a href="https://help.tableau.com/current/server-linux/sv-se/unlicensed.htm" class="xref">Felsök licensiering</a> för att lära dig mer om hur Tableau Server hanterar detta.</td><td>System</td><td>Sant</td></tr><tr><td><p><b>Platsadministratör – Creator</b> eller <b>Platsadministratör – Explorer</b></p><p><i>De här rollerna är bara giltiga om du importerar användare när du är inloggad på en specifik plats.</i></p></td><td>Creator eller Explorer</td><td>Plats</td><td>Sant</td></tr><tr><td><b>Creator</b></td><td>Creator</td><td>None</td><td>Sant</td></tr><tr><td><b>Explorer (kan publicera)</b></td><td>Explorer</td><td>None</td><td>Sant</td></tr><tr><td><b>Explorer</b></td><td>Explorer</td><td>None</td><td>Falskt</td></tr><tr><td><b>Viewer</b></td><td>Viewer</td><td>None</td><td>Falskt</td></tr><tr><td><b>Olicensierad</b></td><td>Olicensierad</td><td>None</td><td>Falskt</td></tr></tbody></table>