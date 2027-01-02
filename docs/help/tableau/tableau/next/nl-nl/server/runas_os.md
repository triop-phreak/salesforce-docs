---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e5f198553da099f1af1b147606e15b28f60b6856075207d42ef7b4694d885e3
title: ‘Uitvoeren als service’-account inschakelen om als besturingssysteem te fungeren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4ad7bca16d03c2cf9a06ee4b207dc6fd647b43cc8ce0c22d1b691531d69b8cf
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Doorgaan naar hoofdinhoud](#main-content)

# ‘Uitvoeren als service’-account inschakelen om als besturingssysteem te fungeren

Als u Kerberos-delegatie met Tableau Server wilt gebruiken, moet u het ‘Uitvoeren als service’-account configureren om als besturingssysteem te fungeren op elk Tableau Server-knooppunt.

1. Selecteer op de computer waarop Tableau Server draait Start > Configuratiescherm > Systeembeheer > Lokaal beveiligingsbeleid.
2. Vouw in het venster Lokale beveiligingsinstellingen het volgende uit: Lokale beleidslijnen, klik op Toewijzingen van gebruikersrechtenen vervolgens met de rechtermuisknop op Fungeren als onderdeel van het besturingssysteem en selecteer dan Eigenschappen.
    
    ![In het venster Lokaal beveiligingsbeleid worden de instellingen voor Toewijzing van gebruikersrechten weergegeven, waarbij de instelling 'Fungeren als onderdeel van het besturingssysteem' is gehighlight.](/tableau/next/nl-nl/server/nl-nl/Img/runas_os.png)
3. Klik in het venster Eigenschappen van het besturingssysteem op Gebruiker of groep toevoegen.
4. Typ de `<domain>\<username>` voor het Tableau ‘Uitvoeren als service’-account (bijvoorbeeld: `MYCOMPANY\tableau_server`). Klik vervolgens op Namen controleren.
5. Wanneer het account correct wordt verwerkt, wordt het onderstreept. Klik op OK.
6. Klik op OK om de vensters voor Lokaal beveiligingsbeleid te sluiten.