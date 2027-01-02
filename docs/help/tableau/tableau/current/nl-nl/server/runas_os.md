---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7a3103f099513fcbfe81cd5adc4451a9e68f1ccd7877a256fd072026291dfb1
title: ‘Uitvoeren als service’-account inschakelen om als besturingssysteem te fungeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/nl-nl/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dddd69f11d1c7dd6b8471a29dedf15d835076d86ebf296372eb3eea7c201adb
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Doorgaan naar hoofdinhoud](#main-content)

# ‘Uitvoeren als service’-account inschakelen om als besturingssysteem te fungeren

Als u Kerberos-delegatie met Tableau Server wilt gebruiken, moet u het ‘Uitvoeren als service’-account configureren om als besturingssysteem te fungeren op elk Tableau Server-knooppunt.

1. Selecteer op de computer waarop Tableau Server draait Start > Configuratiescherm > Systeembeheer > Lokaal beveiligingsbeleid.
2. Vouw in het venster Lokale beveiligingsinstellingen het volgende uit: Lokale beleidslijnen, klik op Toewijzingen van gebruikersrechtenen vervolgens met de rechtermuisknop op Fungeren als onderdeel van het besturingssysteem en selecteer dan Eigenschappen.
    
    ![In het venster Lokaal beveiligingsbeleid worden de instellingen voor Toewijzing van gebruikersrechten weergegeven, waarbij de instelling 'Fungeren als onderdeel van het besturingssysteem' is gehighlight.](/tableau/current/nl-nl/server/nl-nl/Img/runas_os.png)
3. Klik in het venster Eigenschappen van het besturingssysteem op Gebruiker of groep toevoegen.
4. Typ de `<domain>\<username>` voor het Tableau ‘Uitvoeren als service’-account (bijvoorbeeld: `MYCOMPANY\tableau_server`). Klik vervolgens op Namen controleren.
5. Wanneer het account correct wordt verwerkt, wordt het onderstreept. Klik op OK.
6. Klik op OK om de vensters voor Lokaal beveiligingsbeleid te sluiten.