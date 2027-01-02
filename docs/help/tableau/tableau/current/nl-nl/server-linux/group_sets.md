---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6ad3a9f5a8eeaa1c1bbb6283c3d3910dfd50278e871f064d8e1ebebd31d940f
title: Werken met groepensets
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e6a9bf3a059f31349aa9b25e19a13af60fd2761cf9aa8abe8e4ccf3f29265f6
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werken met groepensets

Met ingang van Tableau Server 2024.2 kunt u een container voor uw groepen maken met behulp van groepensets. Een groepenset kan één of meer groepen bevatten en kan worden gebruikt om gedetailleerdere regels toe te passen voor inhoudsmachtigingen die afhankelijk zijn van de groepenset. Wanneer u mogelijkheden inschakelt op basis van een groepenset, moeten gebruikers in de groepen die tot de groepenset behoren, lid zijn van alle groepen voordat de mogelijkheid kan worden geëvalueerd. Op deze manier dwingen groepensets EN-logica af.

**Voordelen van groepensets:**

- U kunt gesynchroniseerde groepen combineren met lokale groepen in machtigingsregels om dynamischere toegangscontrolescenario's mogelijk te maken.
- Gebruik EN-logica voor groepen in machtigingsregels, wat in sommige scenario's de toegangscontrole kan vereenvoudigen

**Opmerkingen:**

- Machtigingsregels voor groepensets worden geëvalueerd na gebruikers- en groepsregels. Zie [Machtigingsregels evalueren](https://help.tableau.com/current/server-linux/nl-nl/permission_effective.htm#EvaluatePermRules) voor meer informatie over deze regels.
- Groepensets kunnen alleen door serverbeheerders worden gemaakt.
- Groepensets mogen niet als een groep van groepen worden gebruikt.

## Groepensets inschakelen

Voordat groepensets voor machtigingen kunnen worden gebruikt, moeten de instellingen voor groepensets worden ingeschakeld.

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Navigeer naar de pagina Instellingen.
3. Schakel in het gedeelte Groepensets het selectievakje Groepensets toestaan in.
    
    ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/abac_groupset_setting.png)

Nadat u groepensets hebt ingeschakeld, wordt de speciale pagina Groepensets weergegeven in het navigatiedeelvenster.

## Groepensets maken

Om een groepenset te maken, navigeert u naar de pagina Groepensets en maakt u een groepenset op dezelfde manier als een groep.

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Navigeer naar de pagina Groepensets en klik op de knop Nieuwe groepensets.
3. Voer een naam voor de groepenset in en klik op Maken.
    
    ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/abac_groupset_create.png)
4. Klik in de tabel Groepensets op de naam van de zojuist gemaakte groepenset en klik op de knop Groepen toevoegen.
5. Selecteer in de lijst met beschikbare groepen de groepen die u aan de groepenset wilt toevoegen en klik op de knop Toevoegen.
    
    ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/abac_groupset_add_groups.png)

## Machtigingen instellen voor groepensets

Als sitebeheerder, projectleider of inhoudseigenaar voegt u inhoudsmachtigingen toe of bewerkt u de inhoudsmachtigingen om de groepenset te kunnen gebruiken.

Stel bijvoorbeeld dat u eigenaar bent van de werkmap 'Slagmensen'. Ga als volgt te werk om machtigingen toe te passen op basis van de groepenset:

1. Ga naar de werkmap en selecteer Machtigingen in het menu Acties.
2. Klik in het dialoogvenster Machtigingen op de knop Regel voor groep/gebruiker toevoegen en doe het volgende:
    1. Voer in het tekstvak de naam van de groepenset in, bijvoorbeeld 'Alle contractanten'.
    2. Selecteer de gewenste mogelijkheden in de sjabloon.
    3. Klik op Opslaan.
        
        ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/abac_groupset_permissions.png)

Wanneer machtigingen worden toegepast met behulp van het groepensetmodel, maakt u machtigingen die van invloed zijn op de gebruikers die lid zijn van _alle_ groepen in de groepenset.

U kunt bijvoorbeeld de toegang tot verschillende werkmapweergaven beperken op basis van de regionale groepsaffiliatie van een gebruiker. Stel dat u gebruikers hebt die toegang hebben tot deze werkmapweergaven: contractanten, contractmanagers, fulltime-werknemers en fulltime-managers.

Groepen die standaardmachtigingen hebben om de werkmap te bekijken: Alle, Noord, Zuid, Oost, West, Fulltime en Managers.

- Voor het gedetailleerde overzicht voor de regio Noord:
    
    - Machtigingen zijn gebaseerd op de groepenset: Regio Noord
    - Groepen in de groepenset: Fulltime, Noord
    
    Resultaat: Alleen fulltime-medewerkers en fulltime-managers in het noorden kunnen de data in de gedetailleerde weergave van de regio Noord zien.
- Voor het gedetailleerde overzicht van alle regio's:
    
    - Groepenset heet Managers
    - Groepen in de groepenset: Alle, Managers
    
    Resultaat: Alleen contract- en fulltime-managers kunnen de data in de gedetailleerde weergave Alle regio's zien.

Zie [Projecten, groepen, groepensets en machtigingen configureren voor beheerde selfservice](https://help.tableau.com/current/server-linux/nl-nl/projects_data_gov.htm) voor meer informatie over machtigingen.