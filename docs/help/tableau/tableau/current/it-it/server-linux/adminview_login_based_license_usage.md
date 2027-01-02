---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 715395b33a7e2c5214d693207f1bccea473e3046bcb28b8f8f335364c9c6cd6b
title: Utilizzo della licenza basata sull’accesso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c57eb5e4e78296b50ac8113e7ec89638545523cb27b1ba431d87b8839975df2d
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[Passa al contenuto principale](#main-content)

# Utilizzo della licenza basata sull’accesso

**Nota:** questa vista è disponibile solo per gli amministratori del sito e gli amministratori del server quando è abilitata la gestione delle licenze basata sull’accesso in Tableau Server. Per informazioni su come passare alle viste amministrative, consulta [Viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) .

La vista Utilizzo della licenza basata sull’accesso permette agli amministratori del server di visualizzare l’utilizzo dell’attivazione della licenza basata sull’accesso per Tableau Cloud o Tableau Server. La vista Utilizzo della licenza basata sull’accesso ti consente di gestire le licenze in modo efficiente e determinare il numero necessario di licenze. Questa vista può aiutarti a rispondere alle seguenti domande:

- Chi utilizza una licenza di Tableau Desktop o Tableau Prep Builder nell’azienda?
- È stato condiviso o trasferito un ruolo Creator?
- Si è verificata qualche attività di attivazione su un computer non previsto?
- Su quale host viene utilizzata l’attivazione?
- Quale ruolo è assegnato all’utente?
- Per quale prodotto Tableau è in uso la licenza?
- Per quale versione di Tableau è in uso la licenza?
- Il ruolo Creator è stato attivato tramite Tableau Desktop o Tableau Prep Builder?
- La postazione Creator è stata attivata?
- Quante postazioni Creator sono in uso?
- Quante postazioni Creator non sono in uso?
- Quando è stata utilizzata per l’ultima volta una postazione Creator?

![Esempio di report sull’utilizzo della gestione delle licenze basata sull’accesso.](/tableau/current/it-it/server-linux/it-it/Img/lblm_usage_report.png)

Oltre a utilizzare la vista amministrativa Utilizzo della licenza basata sull’accesso, puoi accedere ai dati relativi all’utilizzo delle licenze basate sull’accesso ([`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor), [`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor) e [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor)) nel database PostgreSQL del "gruppo di lavoro" del repository di Tableau Server. Prima di poter accedere a questi dati, devi [abilitare l’accesso al repository di Tableau Server](https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

### Filtri

Nella schermata del report puoi modificare la finestra temporale per visualizzare l’ultimo utilizzo delle postazioni, filtrare le azioni, filtrare il nome utente e ordinare in base alle colonne.

- **Intervallo di tempo in giorni**. Immetti il numero di giorni per cui visualizzare i dati sull’utilizzo dei client attivati tramite la gestione delle licenze basata sull’accesso. Puoi visualizzare i dati degli ultimi 30 giorni fino a un massimo di 183 giorni.
- **(Tutti)**. Applica tutti i filtri alla vista.
- **Attivate**. Mostra gli utenti Creator che sono stati attivati tramite la gestione delle licenze basata sull’accesso.
- **In uso**. Mostra gli utenti Creator che sono stati attivati tramite la gestione delle licenze basata sull’accesso con postazioni in uso.
- **Ultimo utilizzo**. Mostra quando è stato utilizzato l’ultima volta il client con la gestione delle licenze basata sull’accesso.
- **Non assegnate**. Mostra quali postazioni Creator attivate tramite la gestione delle licenze basata sull’accesso non sono attualmente assegnate.
- **Nome utente**. Mostra le attivazioni tramite la gestione delle licenze basata sull’accesso in uso da parte dell’utente specificato.

Quando passi il puntatore sulla scheda del filtro, appare un’icona a discesa. Fai clic sull’icona per specificare se la vista deve includere dati corrispondenti al filtro (impostazione predefinita) o escludere i dati corrispondenti al filtro:

![Menu a discesa con due opzioni: Includi valori ed Escludi valori.](/tableau/current/it-it/server-linux/it-it/Img/filter_include_exclude.png)

## **Quali utenze Creator sono in uso negli ultimi <nn> giorni?**

Quest’area della dashboard mostra un elenco di tre tipi di licenze (attivate, in uso e non assegnate). Passando il puntatore sull’indicatore Attivate, In uso o Non assegnate, vengono fornite informazioni che comprendono l’utente registrato della copia di Tableau. Fai clic sull’intestazione di una colonna per ordinare l’elenco.

## **Quali utenze Creator non sono state utilizzate negli ultimi <nn> giorni**

Quest’area della dashboard visualizza un elenco di licenze non utilizzate durante il periodo di tempo specificato. Una linea temporale mostra la data dell’ultimo utilizzo. Passando il puntatore sopra l’ultimo indicatore utilizzato, vengono fornite informazioni che comprendono l’utente registrato della copia di Tableau.