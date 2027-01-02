---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9647cbed6773bd596f2e4229963812fa9e4472d0cfb265032d6f7c2d20c90426
title: Gestire le regole di routing
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/it-it/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a965c798139007ae601f549a99a604a6e3f6b09131ef1000c12c8b2f53be266c
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Passa al contenuto principale](#main-content)

# Gestire le regole di routing

Le regole di routing determinano quale pool di Tableau Bridge deve gestire il traffico per domini specifici e, facoltativamente, il progetto Tableau a cui deve appartenere.

**Nota:** le regole di routing sostituiscono l’elenco consentiti della rete privata con il routing basato su domini e progetti.Le voci esistenti dell’elenco consentiti diventano regole di routing **Consenti** assegnate agli stessi pool. In questo modo non devi crearle di nuovo.

## Prerequisiti

- Prima di creare una regola Consenti, crea almeno un pool non predefinito.
- Identifica i domini di destinazione (ad esempio, myco.com, \*.myco.com, 172.16.0.0).

**Nota:** i domini di proprietà di Tableau, ad esempio \*.tableau.com, non sono supportati.

## Condizioni delle regole

Ogni regola di routing è costituita da tre parametri configurabili:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Condizione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrizione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Obbligatoria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tipo di regola</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Consenti</b> instrada il traffico corrispondente a un pool specifico.<b>Blocca</b> impedisce a Bridge di instradare il traffico che soddisfa le condizioni della regola.Alle regole Blocca non viene assegnato un pool.Le regole devono essere univoche.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sì</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dominio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome di dominio o indirizzo IP a cui viene applicata la regola.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sì</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Progetto</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Uno o più progetti Tableau (compresi i sottoprogetti nidificati) da includere nell’ambito della regola.Se non specifichi questa condizione, la regola viene applicata a tutti i progetti nel dominio.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Facoltativa</p></td></tr></tbody></table>

**Nota**: ogni combinazione di regole deve essere univoca.Le condizioni a livello di progetto sono valide solo per le risorse pubblicate da Tableau Desktop o Tableau Prep.I contenuti di Web authoring vengono valutati solo in base al dominio.

## Pool e regole di routing

I pool Bridge distribuiscono le query e gli aggiornamenti delle estrazioni live tra i client Bridge loro assegnati.Le regole di routing determinano a quale pool è destinata una query specifica: se una query corrisponde al dominio (e al progetto, se specificato) di una regola, Bridge la instrada al pool di tale regola anziché ricorrere al pool predefinito.

**Nota**: prima di impostare le regole di routing, crea i pool di destinazione.Una regola **Consenti** richiede almeno un pool non predefinito a cui instradare il traffico.

## Creare una regola di routing

1. Nella pagina **Impostazioni** del sito vai alla sezione **Regole di routing**.
2. Fai clic su **\+ Aggiungi regola di routing**.
3. Per **Tipo di autorizzazione** seleziona **Consenti** o **Blocca**.
4. In **Regola di routing** immetti il dominio interessato dalla regola in Dominio.
5. (Facoltativo) In **Progetto** seleziona uno o più progetti da includere nell’ambito della regola.Utilizza la casella di ricerca o espandi il progetto e seleziona cartelle o sottoprogetti.
    
    Per applicare la regola al dominio indipendentemente dal progetto, lascia vuoto il campo **Progetto**.
6. Se hai selezionato **Consenti**, seleziona il **pool** che deve gestire il traffico che soddisfa le condizioni della regola.
7. Fai clic su **Salva**.

Se una nuova regola è il duplicato di una regola esistente, non verrà salvata.Sulla regola viene visualizzata un’icona di avviso finché la regola non viene resa univoca.

![](/tableau/current/it-it/online/it-it/Img/routing_rule_441x449.png)

**Nota:** le condizioni basate su progetti vengono attualmente applicate solo alle risorse connesse a Bridge pubblicate da Tableau Desktop o Tableau Prep.I contenuti pubblicati tramite Web authoring possono essere filtrati solo in base al dominio, poiché nel momento in cui viene valutata una regola le informazioni sui progetti non sono disponibili per le risorse create tramite Web authoring.

## Modificare una regola di routing

1.Nella tabella **Regole di routing** trova la regola che desideri modificare.

2.Nella colonna **Azioni**, fai clic sull’icona di modifica.

3.Aggiorna il tipo di regola, il dominio, il progetto selezionato o il pool, quindi fai clic su **Salva**.

Se la regola modificata è il duplicato di una regola esistente, non puoi salvarla.L’icona di avviso rimane visualizzata finché non rendi univoca la regola.

## Eliminare una regola di routing

Nella colonna **Azioni** fai clic sull’icona di eliminazione accanto alla regola.Non puoi ripristinare le regole eliminate.Il traffico segue automaticamente la regola successiva pertinente o viene instradato al pool predefinito.

**Nota:** le regole Blocca vengono applicate a tutto il sito.Non è possibile bloccare solo un sottoinsieme di progetti in un dominio.

## Visualizzare e organizzare le regole di routing

Utilizza l’elenco a discesa **Visualizza in base a** sopra la tabella delle regole di routing per raggruppare le regole in modo diverso.Puoi raggruppare le regole per:

- **Regole di routing:** mostra una riga per regola. È la vista predefinita.
- **Domini:** raggruppa le regole per dominio. Per ciascun dominio mostra il numero di regole e un collegamento per aggiungere un’altra regola al dominio.
- **Pool:** raggruppa le regole in base al pool di destinazione dell’instradamento.
- **Tipo di autorizzazione:** raggruppa le regole in base al tipo, **Consenti** o **Blocca**.

Se una regola include più progetti, fai clic sull’icona ⓘ accanto ad essa per visualizzare l’elenco completo dei progetti e dei sottoprogetti a cui viene applicata.Un’icona di avviso nella colonna **Stato** indica che la regola richiede attenzione.Ad esempio, viene visualizzata un’icona di avviso se un progetto a cui la regola fa riferimento è stato eliminato dal sito.Modifica la regola, quindi aggiorna o rimuovi il progetto in questione.

## Migrazione dall’elenco consentiti della rete privata

Le regole di routing sostituiscono l’elenco consentiti dei domini della rete privata. Se per mappare i domini ai pool utilizzavi l’elenco consentiti, le voci esistenti diventano automaticamente regole di routing **Consenti** che puntano agli stessi pool.Non hai bisogno di ricreare le voci.

Dopo la migrazione il **pool predefinito** rimane disponibile per garantire la compatibilità con le versioni precedenti, ma non rappresenta più la modalità consigliata per gestire il routing.Per un maggiore controllo, crea pool dedicati e utilizza regole di routing per mapparli ai domini e, facoltativamente, ai progetti.

## Come viene determinato il routing basato su progetti

Quando una regola di routing include una condizione relativa a un progetto, Bridge valuta il progetto che contiene l’origine dati o la connessione virtuale interessata dalla query.Bridge non valuta il progetto che contiene la cartella di lavoro o il flusso che utilizza la connessione.Nella maggior parte dei casi, si tratta dello stesso progetto.I progetti sono diversi se, ad esempio, un’origine dati appartiene a un progetto ma è utilizzata da cartelle di lavoro in altri progetti.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Tipo di contenuto</td><td style="font-weight: bold;">Progetto utilizzato per il routing</td></tr><tr><td>Aggiornamento dell’estrazione di origini dati pubblicate (PDS) o connessioni virtuali (VConns)</td><td>Progetto PDS o VConn</td></tr><tr><td>Cartella di lavoro con una connessione live a una PDS</td><td>Progetto PDS</td></tr><tr><td>Cartella di lavoro su VConn (live)</td><td>Progetto VConn</td></tr><tr><td>Cartella di lavoro → direttamente a un database o a un file (origine dati incorporata)</td><td>Progetto della cartella di lavoro</td></tr><tr><td>Flusso su PDS (live)</td><td>Progetto PDS</td></tr><tr><td>Flusso su VConn (live)</td><td>Progetto VConn</td></tr><tr><td>Flusso → direttamente a un database o a un file</td><td>Progetto del flusso</td></tr><tr><td>PDS con una connessione live a una VConn</td><td>Progetto VConn</td></tr><tr><td>Origine dati componibile (non in MVP) - PDS2 su PDS1 (live)</td><td>Progetto PDS1</td></tr><tr><td>Cartella di lavoro su Composable DS (PDS2 su PDS1 live)</td><td>Progetto PDS1</td></tr><tr><td>Flusso su origine dati componibile</td><td>Non supportato</td></tr></tbody></table>

## Impatto sulle origini dati condivise

Se un’origine dati in un progetto condiviso o centralizzato (ad esempio, “BITeam”) viene utilizzata da cartelle di lavoro di un progetto di un altro reparto (ad esempio, “Finance”), le query su tale origine dati vengono instradate in base al progetto dell’origine dati condivisa.Per instradare le query di reparti diversi a pool diversi, pubblica una copia dell’origine dati nel progetto di ogni reparto anziché condividere un’origine dati tra più progetti.

## Limitazioni

- Le regole di routing non supportano le origini dati componibili.Il comportamento di routing di una cartella di lavoro basata su un’origine dati componibile non è definito.
- Per i contenuti creati con il Web authoring, le regole di routing vengono applicate solo in base al dominio.Le condizioni basate su progetti non sono disponibili(consulta la [nota](#Note:)).
- La modifica in blocco di più regole di routing contemporaneamente non è attualmente supportata.Ad esempio, non è supportata la modifica del dominio o del pool in più regole contemporaneamente.