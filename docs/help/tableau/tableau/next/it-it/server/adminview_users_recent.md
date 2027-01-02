---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd4abf1d6ce393991e5584c9beb07b52cfd2ed31cb96c8df160c91d331ce4ebd
title: Azioni per utenti recenti
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c2c554618cb9ccdf7e8792ee9aa919f8939561de9a0ba101233037674e09ba9
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Passa al contenuto principale](#main-content)

# Azioni per utenti recenti

La vista Azioni per utenti recenti mostra quali utenti registrati sono stati attivi su Tableau Server nelle ultime 24 ore. Questo può essere utile se hai bisogno di eseguire alcune attività di manutenzione e desideri sapere quanti e quali utenti ne risentiranno e soprattutto quali operazioni stanno eseguendo su Tableau Server.

La vista utenti Attivi, Attivi di recente e Inattivi mostra gli utenti attualmente collegati a Tableau Server. Per questa vista, un utente attivo è colui che ha eseguito un’azione negli ultimi 5 minuti, un utente recentemente attivo è colui che ha eseguito un’azione entro 30 minuti e un utente inattivo è colui che ha eseguito un’azione più di 30 minuti fa. Le azioni vengono visualizzate nella sezione inferiore della vista.

![Tabella con due sezioni. La prima sezione contiene un elenco di utenti, i nomi dei relativi siti associati e l’ora della loro ultima attività. La seconda sezione mostra un grafico a dispersione delle azioni degli utenti nel tempo.](/tableau/next/it-it/server/it-it/Img/adminview_recentuser.png)

Seleziona un utente per visualizzare solo le azioni che ha eseguito di recente. Posiziona il puntatore del mouse su un’azione per visualizzarne i dettagli.

![Le informazioni mostrano il tipo di azione eseguita per ultima da un utente e quando è avvenuta.](/tableau/next/it-it/server/it-it/Img/adminview_user_recent01.png)