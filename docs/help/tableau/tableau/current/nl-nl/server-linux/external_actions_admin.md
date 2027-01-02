---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6df3337ab079773757f55aca4664a45b634878de3435aa27f90a3b47765155e5
title: Integratie van de workflow externe acties configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7b409dba64567f4f48e4819c2f482969148cc8afbd37cfb0e3149206f4a8d84
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Externe acties-workflow-integratie configureren

**Opmerking:** externe acties in Tableau zijn afhankelijk van de functionaliteit van Salesforce Flow.Met deze functie wordt uw geselecteerde data naar Salesforce Flow verzonden, dat op een aparte Salesforce-infrastructuur draait.Het gebruik van Salesforce Flow en andere Salesforce-producten en -services is onderworpen aan uw overeenkomst met Salesforce.

Zie [Externe acties integreren](https://help.tableau.com/current/pro/desktop/nl-nl/external_actions.htm) voor meer informatie over hoe u Externe acties gebruikt.

## Edities, siterollen en vereiste machtigingen

Om Externe acties\-workflows te configureren en te gebruiken moeten u en iedereen die workflows gaat gebruiken, bepaalde siterollen en -machtigingen hebben in edities van Salesforce en Tableau die Externe acties ondersteunen.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Product</th><th>Edities</th><th>Siterollen en machtigingen</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/nl-nl/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/nl-nl/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> of <a href="https://www.tableau.com/nl-nl/products/server" target="_blank">Tableau Server</a> versie 2022.3 of hoger</td><td><p><b>Een workflow maken of bewerken:</b> de siterol <a href="https://help.tableau.com/current/blueprint/nl-nl/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> of <a href="https://help.tableau.com/current/blueprint/nl-nl/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (kan publiceren) en machtigingen om werkmappen te bewerken en op te slaan (<a href="https://help.tableau.com/current/server-linux/nl-nl/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/nl-nl/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>Data verzenden</b>: gemachtigd zijn om Beknopte data te downloaden <img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>Een workflow gebruiken:</b> elke siterol</p></td></tr><tr><td>Salesforce</td><td>Essentials, Professional, Enterprise, Performance, Unlimited of Developer-editie (zie <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Salesforce-edities</a>)</td><td><p><b>Een flow maken of bewerken:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Flowmachtigingen beheren</a> (in het Engels)</p><p><b>Een flow gebruiken:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Machtiging voor flowuitvoer</a> of <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">Flow gebruikersinstelling op de gebruikersdetailpagina</a> of de instelling <i>Standaardgedrag negeren en toegang beperken tot ingeschakelde profielen of machtigingen</i> in flowknooppunt (zie <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">Hoe werkt flowbeveiliging?</a>). Al deze artikelen zijn in het Engels.</p></td></tr></tbody></table>

## Implementatievereisten voor Externe acties

Om de workflow-extensie Externe acties te gebruiken, moet de Salesforce-beheerder [een verbonden app maken](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm) in Salesforce voor Tableau Server.

Ook moet het domein voor de Tableau Server- of Tableau Cloud-site waar de extensie wordt geïmplementeerd, worden toegevoegd aan de [Cross-Origin Resource Sharing (CORS)-toelatingslijst van Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm) (artikel in het Engels).

## Externe acties in- of uitschakelen

In Tableau 2022.3 en hoger is de Externe acties\-functie van Tableau standaard ingeschakeld.U kunt de functie uitschakelen via de opdrachtregelinterface (CLI) van Tableau Services Manager (TSM) of door instellingen op siteniveau te configureren.

### De TSM CLI gebruiken

[Gebruik de TSM CLI](https://help.tableau.com/current/server/nl-nl/tsm.htm) om de waarde voor de configuratiesleutel `vizqlserver.workflow_objects_enabled` in te stellen op `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`.

Nadat u de waarde van de configuratiesleutel hebt gewijzigd, moet u de wijziging toepassen met behulp van de opdracht `tsm pending-changes apply`.Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart.Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats.U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar deze optie verandert niets aan het herstartgedrag.Als de wijzigingen geen herstart vereisen, worden de wijzigingen zonder prompt toegepast.Zie [tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

### Site-niveau-instellingen wijzigen

Zie [Referentie site-instellingen](https://help.tableau.com/current/server/nl-nl/sites_add.htm) voor meer informatie over het aanpassen van instellingen op siteniveau in Tableau Server.