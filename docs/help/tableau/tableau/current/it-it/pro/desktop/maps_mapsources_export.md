---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ea1b5319f251eb61f5941e876a1a0547e455e70ba0b3088ccc6ecc4562d7d5e
title: Salvare un’origine della mappa
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2445811c079d2b498ea07ed8a36bd8b93a02b94546a0820815cda52fca2cc89d
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Salvare un’origine della mappa

Dopo aver aggiunto una mappa Mapbox o un server WMS alla cartella di lavoro, è possibile salvarla come origine della mappa Tableau con estensione .tms.

Salvando una mappa Mapbox o di un server WMS come origine della mappa Tableau consente di condividerla con altri utenti in modo che possano importarla rapidamente nelle proprie cartelle di lavoro e utilizzarla per creare nuove viste mappa. Per maggiori informazioni sull’importazione di un’origine della mappa Tableau in una cartella di lavoro, consulta [Importare un’origine della mappa](https://help.tableau.com/current/pro/desktop/it-it/maps_mapsources_import.htm).

1. Seleziona Mappa > Mappe di sfondo > Servizi mappe. Viene visualizzata la finestra di dialogo Servizi mappe.
2. Seleziona la mappa che desideri salvare come origine della mappa Tableau, quindi fai clic su Esporta. Viene visualizzata la finestra di dialogo Esporta connessione.
3. Digita un nome per il file, scegli una posizione e fai clic su Salva.

L’origine della mappa Tableau include tutte le impostazioni predefinite del livello mappa specificate nella cartella di lavoro. Ad esempio, l’origine della mappa includerà qualsiasi set personalizzato di livelli mappa specificati per la visualizzazione predefinita. Per maggiori informazioni, consulta [Personalizzare l’aspetto della mappa](https://help.tableau.com/current/pro/desktop/it-it/maps_options.htm#SetDefaultMapLayers) nella sezione Impostare i livelli mappa.

**Nota:** se modifichi le impostazioni predefinite per le opzioni dei livelli mappa, dovrai esportare nuovamente la mappa per includere le nuove impostazioni nel file di origine della mappa Tableau.

## Vedi anche:

[Selezionare le mappe di sfondo](https://help.tableau.com/current/pro/desktop/it-it/maps_mapsources.htm)