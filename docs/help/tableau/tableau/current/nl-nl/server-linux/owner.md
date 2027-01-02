---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 877a4936fcfbf449fe26ac106edb13e0ad41d9773379b3755b1b59cc3e9e5bc3
title: Het eigendom van inhoud beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fab333f14deb5b1372deabea77b1d112102792af19d7baa41bdb95f434d3ce23
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het eigendom van inhoud beheren

Wanneer u een databron, werkmap of flow publiceert op Tableau Server of wanneer u een project creëert, wordt u daar de _eigenaar_ van. Een eigenaar van inhoud, een projectleider met een geschikte siterol of een beheerder kan het eigendom van een inhoudsasset wijzigen. Nadat het eigendom is overgedragen, heeft de oorspronkelijke eigenaar geen speciale band meer met het inhoudsitem en wordt de toegang tot het item bepaald door de machtigingen van deze gebruiker voor het project of dat specifieke item.

## Wie kan het eigendom wijzigen of krijgen, per inhoudstype

Of u het eigendom kunt wijzigen of het eigendom kunt krijgen, hangt af van uw machtigingen en uw relatie met de inhoudsasset, zoals beschreven in de volgende tabel.

**Opmerking:** volledige projectleidertoegang is alleen beschikbaar bij bepaalde siterollen. Zie [Beheer op projectniveau](https://help.tableau.com/current/server-linux/nl-nl/projects.htm#project-admin) voor informatie.

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>Type inhoudsasset</b></td><td><b>Wie kan het eigendom wijzigen</b></td><td><b>Aan wie kan het eigendom worden overgedragen?</b></td></tr><tr><td><p><strong>Projecten op hoogste niveau</strong></p></td><td><ul><li>Serverbeheerder<sup>1</sup></li><li>Sitebeheerder</li></ul></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (kan publiceren)</li></ul></td></tr><tr><td><p><strong>Onderliggende (geneste) projecten</strong></p></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Projecteigenaar</li></ul></td><td><p>Elke beheerder of eigenaar, <i>behalve </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> en <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Werkmappen en databronnen</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Eigenaar van werkmap of databron</li><li>Projectleider of eigenaar van het project dat het item bevat</li></ul></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (kan publiceren)</li></ul></td></tr><tr><td><strong>Statistieken</strong> (De verouderde functie Statistieken is in februari 2024 buiten gebruik gesteld voor Tableau Cloud en in Tableau Server versie 2024.2. Zie <a href="https://help.tableau.com/current/online/nl-nl/metrics_create.htm">Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)</a> voor meer informatie.)</td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Eigenaar van de statistiek</li><li>Projectleider of eigenaar van het project dat het item bevat</li></ul></td><td><p>Elke beheerder of gebruiker van de site, <i>behalve </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> en <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Flows</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Eigenaar van flow (2025.2 en later)</li></ul></td><td><ul><li><p>Serverbeheerder</p></li><li><p>Sitebeheerder</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>Opmerking</b>: in versie 2025.1 en eerder kunnen server- en sitebeheerders alleen nog zichzelf als eigenaar aanwijzen.</p></td></tr><tr><td><strong>Datarollen</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Eigenaar van datarol</li><li>Projectleider of eigenaar van het project dat het item bevat</li></ul></td><td><p>Elke beheerder of gebruiker van de site, behalve <span class="mc-variable Variables.sku-explorer variable">Explorer</span> en <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Verzamelingen</strong></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Eigenaar van de verzameling</li></ul></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer</span></li></ul></td></tr><tr><td><strong>Virtuele verbindingen</strong><sup>2</sup></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Eigenaar van virtuele verbinding</li></ul></td><td><ul><li>Serverbeheerder</li><li>Sitebeheerder</li><li>Creator</li></ul></td></tr></tbody></table>

1 De siterol Serverbeheerder is alleen van toepassing op Tableau Server, niet op Tableau Cloud.

2 Voor virtuele verbindingen is Databeheer vereist. Zie [Over Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_overview.htm) voor meer informatie. Houd er rekening mee dat u over de databasereferenties moet beschikken om een virtuele verbinding te kunnen bewerken.

## Overwegingen bij het wijzigen van het eigendom van inhoud

- Voordat u een gebruiker verwijdert uit Tableau Server, dient u ervoor te zorgen dat deze geen eigenaar van inhoud is.
    - Als de gebruiker wel eigenaar is van inhoud, dient u het eigendom van die assets opnieuw toe te wijzen voordat u de gebruiker kunt verwijderen. Anders wordt hun siterol ingesteld op Zonder licentie, maar worden ze niet verwijderd en kan alleen een beheerder bepaalde acties op die inhoud uitvoeren. Wijs het eigendom van werkmappen of databronnen met ingesloten referenties opnieuw toe voordat u de siterol van de gebruiker instelt op Zonder licentie of de gebruiker verwijdert.
    - Als u het eigendom wijzigt van een werkmap, databron of flow die ingesloten referenties bevat om verbinding te maken met onderliggende data, worden de ingesloten referenties verwijderd. Ook moet u zich opnieuw authenticeren om verbinding te maken.
    
    **Opmerking:** dit geldt niet voor ingesloten referenties die een beheerde sleutelketen toepassen. In die gevallen blijven de referenties behouden, zelfs na de eigendomsoverdracht.
    
    Verbindingen met gepubliceerde databronnen worden geverifieerd door de oorspronkelijke floweigenaar en geautoriseerd op basis van zijn of haar machtigingen. De nieuwe eigenaar moet de benodigde lees-/schrijfmachtigingen voor die databron hebben. Anders zou de flow mislukken bij het verbinden met of schrijven naar de databron.
    
    - Het kan ook nodig zijn om het eigendom van invoer- of uitvoerdatabronnen voor een flow over te dragen aan de nieuwe eigenaar. Ook moeten zijn of haar machtigingen voor de databron mogelijk worden bijgewerkt.
    - U kunt de ingesloten referenties bijwerken door de verbindingsgegevens te bewerken op Tableau Server. Zie [Verbindingen bewerken](https://help.tableau.com/current/server-linux/nl-nl/connections_modify.htm) voor meer informatie. Voor flows geldt dat u de flow kunt openen en bewerken in Tableau Prep-webauthoring, en opnieuw publiceren met de nieuwe inloggegevens.
- U kunt alleen het eigendom overdragen van gepubliceerde flows. Het eigendom van flowconcepten kan niet worden gewijzigd.
- Als u machtigingen voor projecten niet vergrendelt, zorg er dan voor dat de gebruikers aan wie u het eigendom van de inhoud toewijst op de hoogte zijn van uw richtlijnen voor machtigingen. U kunt ook rekening houden met de machtigingen wanneer u het eigendom wijzigt. In ontgrendelde projecten kunnen eigenaren van inhoud standaard de machtigingen voor hun inhoud instellen. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#LockProject) voor meer informatie.
- U kunt de eigenaar van een statistiek wijzigen in een gebruiker met de siterol Viewer of Explorer. Dit wordt echter afgeraden omdat de vernieuwing van de statistiek dan wordt opgeschort. De siterol Creator of Explorer (kan publiceren) is vereist om een statistiek te vernieuwen, te overschrijven of te verwijderen.

## De eigenaar van een inhoudsbron wijzigen

1. Meld u aan bij de webomgeving van Tableau Server en selecteer Verkennen in het navigatiemenu.
2. Navigeer naar de inhoud die u aan iemand anders wilt toewijzen.
    - Als u meerdere instanties van hetzelfde indhoudstype opnieuw wilt toewijzen, bijvoorbeeld meerdere werkmappen, selecteert u het inhoudstype in het vervolgkeuzemenu.
    - Als u meerdere items binnen hetzelfde project opnieuw wilt toewijzen, navigeert u naar het project.
        
        Als u niet zeker weet waar u een onderliggend project kunt vinden, geeft u filters weer en selecteert u Alle projecten tonen.
    - Als u meerdere inhoudsitems met dezelfde eigenaar opnieuw wilt toewijzen, zoekt u de gebruiker op de pagina Gebruikers.
3. Selecteer eerst de items die u opnieuw wilt toewijzen en vervolgens Acties > **Eigenaar wijzigen**.
    
    Welke andere menuopdrachten u ziet, is afhankelijk van het inhoudstype.
    
    ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/owner_wkbks_change.png)
4. Typ de naam van een gebruiker of selecteer een gebruiker in de lijst.
    
    ![Een formulier voor het wijzigen van de eigenaar van geselecteerde werkmappen en flows.](/tableau/current/nl-nl/server-linux/nl-nl/Img/owner_change_256.png)
5. Selecteer **Eigenaar wijzigen**.