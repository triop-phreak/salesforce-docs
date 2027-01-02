---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 724fa00c5be43f8493da3863efbe7819ce38bbf6d63e3bbbcf91b34a0428d7c0
title: Een virtuele verbinding publiceren en machtigingen instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/dm_vconn_publish_save.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_publish_save.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f65d40730f01d5a8c0795c29b2f496ca1989d9a01597a5bcd5c1a4d55aeed081
description: Publish a virtual connection and set permissions so others can use it.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een virtuele verbinding publiceren en machtigingen instellen

Wanneer u in de virtuele verbindingseditor werkt, worden uw wijzigingen automatisch als concept opgeslagen terwijl u werkt. Als u een nieuwe virtuele verbinding met andere gebruikers wilt delen, moet u deze publiceren.

## Concept opslaan

U kunt handmatig een concept van de verbinding opslaan door op het pictogram Opslaan ![Pictogram Opslaan](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Save_16px_medium.png) in de werkbalk te klikken of door in het menu Bestand \> Concept opslaan te selecteren.

Wanneer u een gepubliceerde virtuele verbinding bewerkt, blijft de verbinding beschikbaar voor gebruikers in de huidige gepubliceerde staat. U kunt uw updates als concept opslaan terwijl u in de editor aan de verbinding werkt. Als u de updates van de virtuele verbinding met andere gebruikers wilt delen, moet u deze publiceren.

### Concept in uitvoering

Als u de editor sluit terwijl u een gepubliceerde virtuele verbinding bijwerkt, kunt u de eerstvolgende keer dat u binnen zeven dagen de verbinding in de editor opent, doorgaan met het maken van bewerkingen aan de bestaande conceptversie, een nieuwe conceptversie starten of de verbinding in de huidige gepubliceerde staat openen door te klikken op Annuleren.

![Bericht Concept bestaat al](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_vconn_draft_exists.png)

Als u wilt terugkeren naar een conceptversie van een niet-gepubliceerde virtuele verbinding, moet u de URL van het concept handmatig opslaan **voordat** u de editor sluit. De eerstvolgende keer dat u binnen zeven dagen aan de verbinding wilt werken, kunt u de URL gebruiken om het concept in de editor te openen. Bijvoorbeeld:

`https://yourserver.test.com/published-connection-editor/?draft=d1789edc-5d9f-40ae-988d-9fc879f37a98`

## Verbinding publiceren

Een nieuwe verbinding publiceren:

1. Klik op de knop Publiceren in de rechterbovenhoek van de editor of selecteer in het menu Bestand \> Publiceren.
2. In het dialoogvenster Publiceren:
    1. Typ een naam in het veld Naam.
    2. Selecteer een project waarin u de verbinding wilt opslaan.
3. Klik op Publiceren.

Als u een bijgewerkte verbinding wilt publiceren, klikt u op de knop Publiceren in de rechterbovenhoek van de editor of selecteert u in het menu Bestand \> Publiceren.

## Machtigingen instellen voor een virtuele verbinding

Nadat u een virtuele verbinding hebt gepubliceerd, moet u de machtigingen instellen zodat anderen deze kunnen gebruiken. Standaard kunnen alle gebruikers de verbinding Weergeven, wat betekent dat ze de verbinding onder Virtuele verbindingen in Tableau kunnen zien staan. Maar tenzij u de optie Verbinden op Toegestaan instelt, kunnen alleen u en beheerders de virtuele verbinding gebruiken. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_overview.htm#VConnOverviewPermissions) voor meer informatie over de optie Verbinden.

Machtigingen instellen:

1. Ga naar de virtuele verbinding.
2. Open het menu Acties (...) en klik op Machtigingen.
3. Schakel het vakje onder het pictogram Verbinden in, zodat alle gebruikers verbinding kunnen maken.
    
    ![Machtigingsselectievakje Verbinding toegestaan](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_vconn_connect_allowed.png)
    
    > [!TIP]
    > 
    > u kunt extra regels toevoegen als u de machtiging alleen aan bepaalde gebruikers of groepen wilt verlenen.
4. Klik op Opslaan.

Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#contentlevel-permissions) voor meer informatie over machtigingen voor Tableau-inhoud. Voor informatie over het insluiten van wachtwoorden wanneer u Tableau-inhoud publiceert, zoals een databron of werkmap die gebruikmaakt van een virtuele verbinding, raadpleegt u [Virtuele verbindingen](https://help.tableau.com/current/server/nl-nl/publishing_sharing_authentication.htm#virtual-connection-embedded-password) in de Tableau Server Help.

## Wie kan dit doen?

Als u een virtuele verbinding wilt publiceren of er machtigingen voor wilt instellen,

- hebt u referenties nodig voor de database waarmee de virtuele verbinding verbinding maakt, en
- moet u een server- of sitebeheerder bent, of een Creator.

## Volgende stap

Nadat u een virtuele verbinding hebt gepubliceerd en de betreffende machtigingen hebt ingesteld, kunt u [Een virtuele verbinding gebruiken](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_use.htm).