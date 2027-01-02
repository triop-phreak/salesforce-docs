---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f39b6b54e923a87b49eb58c54a222c512c7c7f632e7e2267ee5091b20003f20a
title: Concedi ruolo all’accesso (Concedi licenza all’accesso)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/grant_role.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 379c5cb7daca050d5180e387092e8dd954c9697de890031613d5786555115e40
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Passa al contenuto principale](#main-content)

# Concedi licenza all’accesso

L’opzione Concedi licenza all’accesso (Concedi ruolo all’accesso) consente agli utenti senza licenza di gruppi specifici di ottenere una licenza quando accedono a un sito Tableau. Questo semplifica il provisioning delle licenze per gli amministratori ed evita all’utente di dover richiedere una licenza prima di utilizzare Tableau.

Per maggiori informazioni sulle funzionalità dei ruoli sul sito e i ruoli minimi sul sito, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).

Supponiamo ad esempio di avere un gruppo di Active Directory denominato Marketing, in cui sono presenti 100 utenti ma solo 25 devono accedere a Tableau Server. Un amministratore del sito o del server può importare tutti gli utenti del gruppo di Active Directory Marketing, impostare il ruolo minimo del sito per il gruppo su Explorer e selezionare Concedi ruolo all’accesso. Quando uno degli utenti di Tableau nel gruppo Marketing accede al proprio sito Tableau, gli verrà concessa una licenze Explorer. Gli utenti che non hanno bisogno di Tableau Server rimangono senza licenza, a meno che non eseguano l’accesso.

**Nota:** per maggiori informazioni sui vantaggi e le procedure consigliate, consulta [Concedi ruolo all’accesso](https://help.tableau.com/current/blueprint/it-it/bp_license_management.htm#grant-role-on-sign-in) in Tableau Blueprint, lo strumento di pianificazione di Tableau per le organizzazioni basate sui dati.

## Attivare Concedi ruolo all’accesso

Puoi abilitare l’opzione Concedi ruolo all’accesso per gruppi nuovi o esistenti. Di seguito viene illustrato come usare Concedi ruolo all’accesso per aggiungere nuovi utenti idonei per una licenza, ma che potrebbero non utilizzarne una. Questo può essere utile quando l’azienda ha molti utenti idonei, ma dispone di licenze limitate per Tableau.

1. In un sito fai clic su Gruppi, quindi su Aggiungi gruppo.
    
    Aggiungi i nuovi utenti importando un gruppo di Active Directory. Digita il nome del gruppo che desideri importare, quindi seleziona il nome del gruppo nell’elenco risultante.
    
    ![Finestra di dialogo per l’importazione di un gruppo da Active Directory.](/tableau/current/it-it/server-linux/it-it/Img/import_AD_group1.png)
2. Seleziona il ruolo minimo del sito per gli utenti e seleziona Concedi ruolo all’accesso.
    
    Tutti gli utenti nel gruppo di Active Directory selezionato verranno importati come utenti senza licenza. Il provisioning del ruolo minimo del sito impostato per il gruppo verrà effettuato solo per gli utenti del gruppo che eseguono l’accesso a Tableau Server.
    
    ![Finestra di dialogo per l’importazione di un gruppo da Active Directory con il menu a discesa Ruolo sul sito espanso ed Explorer amministratore sito selezionato.](/tableau/current/it-it/server-linux/it-it/Img/import_AD_group2.png)
3. Fai clic su Importa.

**Nota:** l’opzione Concedi ruolo all’accesso può essere attivata anche nei gruppi locali per eseguire il provisioning dei ruoli minimi del sito ai membri del gruppo quando accedono a Tableau Server. Per maggiori informazioni, consulta [Creare un gruppo locale](https://help.tableau.com/current/server-linux/it-it/groups_create_local.htm).

## Modifica dei ruoli utente con Concedi ruolo all’accesso

Se un utente fa parte di un gruppo che usa l’impostazione Concedi ruolo all’accesso, non può essere impostato come senza licenza o su un ruolo inferiore al ruolo minimo sul sito impostato per il gruppo, indipendentemente dal fatto che effettui l’accesso o meno. Tuttavia, gli amministratori o un utente con un profilo amministratore con funzionalità sufficienti possono eseguire manualmente l’upgrade del ruolo sul sito di un utente.

Per eseguire il downgrade del ruolo sul sito di un utente o per revocare la licenza dell’utente per il sito, rimuovere l’utente dai gruppi per cui è abilitata l’impostazione Concedi ruolo all’accesso.

In conformità ai termini del [Contratto di licenza con l’utente finale](https://mkt.tableau.com/legal/tableau_eula.pdf), le licenze concesse in base agli utenti autorizzati possono essere riassegnate in modo permanente a nuovi utenti. È possibile eseguire il downgrade degli utenti a un ruolo sul sito inferiore (incluso Senza licenza) solo quando interrompono definitivamente l’accesso al software server con il ruolo superiore.

## Rimozione degli utenti interessati da Concedi ruolo all’accesso

Puoi rimuovere un utente da un sito solo se l’utente non è proprietario di contenuti. Se tenti di rimuovere un utente che è proprietario di contenuti, il ruolo dell’utente sarà impostato su Senza licenza e verrà rimosso da tutti i gruppi, ma l’utente non verrà rimosso dal sito. Per rimuovere i proprietari di contenuti, rimuovi i proprietari dal gruppo per cui è abilitato Concedi ruolo all’accesso o riassegna la proprietà dei contenuti a un altro utente. Per maggiori informazioni, consulta la sezione Rimuovere utenti da un sito nell’argomento della Guida [Visualizzare, gestire o rimuovere gli utenti](https://help.tableau.com/current/server-linux/it-it/users_view.htm).

Se per il gruppo predefinito All Users è abilitato Concedi ruolo all’accesso, gli utenti che sono proprietari di contenuti non possono essere rimossi dal sito o senza licenza. Per rimuovere o annullare la licenza di questi utenti, riassegna la proprietà dei contenuti a un altro utente, quindi rimuovi o annulla la licenza dell’utente.

L’API REST di Tableau può essere usata per riassegnare la proprietà dei contenuti di una cartella di lavoro. Per maggiori informazioni, consulta il metodo [Aggiorna cartella di lavoro](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) nella Guida dell’API REST. L’API REST può essere usata anche per rimuovere utenti dal sito e trasferire la proprietà dei contenuti a un altro utente. Per maggiori informazioni, consulta il metodo [Rimuovi utente da sito](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) nella Guida dell’API REST.

Per maggiori informazioni sulla modifica della proprietà del contenuto in Tableau Server, consulta [Gestire la proprietà dei contenuti](https://help.tableau.com/current/server-linux/it-it/owner.htm#change-the-owner-of-a-content-resource).