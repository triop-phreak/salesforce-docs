---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c13d948bbd2f488b55fe90e0bb171464366cd89c7d5bd3dfef72de9a742b74c
title: Traffico verso le viste
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c047c5d03c6b8da048d20f2fc9eae9c5442be9e42617b5073c975fb6b9d13df9
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Passa al contenuto principale](#main-content)

# Traffico verso le viste

La vista Traffico verso le viste ti dà la possibilità di vedere quanto del tuo traffico utente è destinato alle viste.

Puoi filtrare le informazioni visualizzate e l’intervallo di tempo da cui provengono selezionando la vista, la cartella di lavoro e l’intervallo di tempo. Gli amministratori dei server possono specificare il sito.

![Due grafici a linee mostrano il numero totale di visualizzazioni per giorno e ora per due utenti distinti.](/tableau/next/it-it/server-linux/it-it/Img/adminview_user_traffic_views.png)

Due linee temporali nella parte superiore della vista indicano in che modo vengono utilizzate le viste per un intervallo di tempo specificato (l’impostazione predefinita corrisponde agli ultimi 7 giorni):

- Qual è il conteggio totale di viste per giorno: mostra il conteggio totale delle viste per giorno, in base ai filtri impostati. Passa il puntatore del mouse su un punto sulla linea per visualizzare il conteggio delle viste. Seleziona il punto per aggiornare le altre sezioni della vista in base alla tua selezione.
- Qual è il conteggio totale di viste per ora: mostra il conteggio delle viste per l’ora del giorno. I filtri e le eventuali selezioni influiscono su questo grafico.

Due grafici a barre nella parte inferiore della vista mostrano i risultati filtrati dal filtro Conteggio viste minimonella parte superiore della vista. Questi mostrano le viste a cui si accede più spesso e gli utenti che vi accedono più frequentemente. Vengono visualizzate solo le viste e gli utenti con un conteggio superiore o uguale al valore minimo di conteggio delle viste:

- Quali sono le viste più visualizzate: si tratta di un elenco delle viste più visitate. Come per le altre sezioni della vista, le informazioni sono limitate dai filtri e da qualsiasi selezione effettuata.
- Chi accede più spesso alle viste: mostra gli utenti che accedono più spesso alle viste ed è limitato dai filtri e da qualsiasi selezione effettuata.