---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d96b4a7fd6ceb4532ec8339dd4b292d1ffc19799b22c75a261e19f4674b316
title: Voorbeeld van configuratiebestand
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/config_file_example.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/config_file_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 764ec86561bd5bc8f4e7344fa1a0023e268ef1e7b1613b5e1ff7740fe636be3f
description: Example of a complete JSON configuration file with gatewaySettings and identityStore entities.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voorbeeld van configuratiebestand

Dit artikel geeft een voorbeeld van een compleet JSON-configuratiebestand, waarin gatewaySettings- en IdentityStore-entiteiten zijn opgegeven. Daarnaast stelt een configuratiesleutel de gatewaytime-out in op 900 seconden.

Uw configuratiebestand zal er anders uitzien, afhankelijk van de opties die u moet instellen.

Mogelijk stelt u tijdens de installatie meerdere JSON-configuratiebestanden in. Als u de waarden wilt instellen voor elk bestand in Tableau Server, voert u de volgende opdracht voor elk configuratiebestand één keer uit:

`tsm settings import -f path-to-file.json`

Nadat u de configuratiebestanden hebt ingesteld, voert u [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) uit om de wijzigingen toe te passen van alle JSON-bestanden die u hebt ingesteld.

{
   "configEntities": {
      "gatewaySettings": {
         "\_type": "gatewaySettingsType",
         "port": 80,
         "publicHost": "localhost",
         "publicPort": 80
      },
      "identityStore": {
         "\_type": "identityStoreType",
         "type": "local",
         "domain": "example.lan",
         "nickname": "EXAMPLE"
      }
    },
     "configKeys": {
        "gateway.timeout": "900"
     }
}

## Entiteiten versus sleutels

Zoals u in het bovenstaande voorbeeld kunt zien, zijn er twee klassen configuratieparameters: configEntities en configKeys.

**configEntities**

Bepaalde soorten configuraties worden uitgevoerd via entiteitensets die zijn toegewezen aan specifieke scenario's, zoals identiteitsopslag- en gatewayconfiguraties. Wanneer u een set configEntities doorgeeft met de opdracht `tsm settings import -f path-to-file.json`, valideert TSM de configuratie. Als doorgegeven waarden ongeldig zijn, geeft TSM een foutmelding. Hierdoor kunt u tijdens het configuratieproces wijzigingen aanbrengen, in plaats van tijdens de initialisatie of runtime een configuratiefout te krijgen.

Entiteiten kunnen alleen worden ingesteld door een configEntities-blok op te nemen in een JSON-bestand.

**Belangrijk**: alle bestanden waar in configEntities naar wordt verwezen, moeten zich op de lokale computer bevinden. Geef geen UNC-paden op.

configKeys

Entiteiten dekken slechts een klein deel van de configuratiewaarden die kunnen worden ingesteld. Er zijn honderden sleutels die overeenkomen met parameters die zijn opgeslagen in YML-bestanden. Tableau Server gebruikt deze parameters om alle configuratie-informatie voor alle services op te slaan.

U kunt afzonderlijke sleutels instellen met de opdracht [tsm configuration](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_configuration_tsm.htm). Maar tijdens de implementatie is het handiger om ze binnen andere configuratiescenario's in JSON-bestanden in te stellen, zoals hierboven weergegeven.

In tegenstelling tot configEntities worden configKeys niet gevalideerd.

**Opmerking:** we raden niet aan om parameters in te stellen die niet zijn gedocumenteerd in [tsm configuration set-opties](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_configuration-set_tsm.htm).