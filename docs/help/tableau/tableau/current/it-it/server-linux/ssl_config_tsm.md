---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff688462cec585b69d218e7dc649dca597cb824811c489d11a935e735d1a398e
title: Configurare il certificato SSL personalizzato per il controller di amministrazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ssl_config_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ssl_config_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5835fe639791fa0cd1f1758cdb2dc8197771e1b58d1dc5d27f404c23652b54b8
description: Configure a custom SSL certificate for the TSM Controller.
---
[Passa al contenuto principale](#main-content)

# Configurare il certificato SSL personalizzato per il controller di amministrazione

Il controller di amministrazione Tableau Server (noto anche come controller) è il componente di gestione per le modifiche amministrative al cluster di Tableau Server. Per impostazione predefinita il controller è installato solo nel (primo) nodo di un cluster di Tableau Server. Sebbene sia tecnicamente possibile eseguire più controller in una singola distribuzione del cluster di Tableau, questa non è una procedura consigliata.

Il controller include un’API che può essere gestita da vari client: interfaccia a riga di comando di TSM, Web Client di TSM, client REST (curl, postman) e così via. Utilizzando questi client, gli amministratori di Tableau Server possono apportare modifiche alla configurazione del cluster di server. Il controller, insieme a Zookeeper, gestisce ed apporta le modifiche alla configurazione tra i nodi.

**Importante:** a partire dalla versione 2025.2 (Tableau Desktop), dalla versione 2025.3 (Tableau Server) e da giugno 2025 (Tableau Cloud), Tableau utilizza OpenSSL 3.4.x e la sicurezza di livello 2.La sicurezza di livello 2 richiede chiavi di 2048 bit o più.Tutte le chiavi di sicurezza di livello 1 esistenti non funzioneranno più e dovrai generare e distribuire una nuova coppia di chiavi.Se hai generato chiavi con lunghezza di almeno 2048 bit come consigliato, non è necessaria alcuna azione.Per maggiori informazioni, consulta [Generare un file chiave](https://help.tableau.com/current/server-linux/it-it/ssl_cert_create.htm#generate-key).

## Funzionalità SSL TSM predefinita

**Nota** Come da convenzione, qui viene utilizzato il termine "SSL" quando si fa riferimento all’utilizzo di TLS per proteggere il traffico HTTPS.

Per impostazione predefinita, la connessione client è crittografata con SSL mediante un certificato autofirmato creato da Tableau Server durante l’installazione e rinnovato dal controller. Oltre alla crittografia, l’identità (nome host o IP) del computer host del controller viene convalidata rispetto al nome del soggetto presentato nel certificato durante l’handshake SSL. Tuttavia, poiché il certificato è autofirmato, l’attendibilità del certificato non è assoluta.

Nel caso della connessione dell’interfaccia a riga di comando al controller, l’impossibilità di considerare assolutamente attendibile il certificato non rappresenta un enorme rischio per la sicurezza, poiché un attacco di tipo "man in the middle" richiederebbe generalmente a un utente malintenzionato l’accesso al cluster di Tableau Server in una rete privata. Se un utente malintenzionato può falsificare il certificato per il controller nello scenario dell’interfaccia a riga di comando, l’utente malintenzionato ha già "le chiavi del regno".

Tuttavia, nello scenario in cui gli amministratori si connettono al controller tramite l’interfaccia utente Web di TSM dall’esterno della rete interna, la mancanza di convalida dell’host tramite un’autorità di certificazione attendibile presenta un rischio maggiore per la sicurezza.

Fino a poco tempo fa, i clienti che eseguivano l’interfaccia utente Web di TSM su un computer Windows potevano inserire il certificato CA di Tableau Server in un archivio radice attendibile di Windows. La maggior parte dei browser convalidava l’attendibilità del certificato in virtù di questa configurazione. Oggi Chrome non convalida più (non considera più attendibili) i certificati autofirmati inseriti nell’archivio attendibilità del sistema operativo. Ora, Chrome (e la maggior parte dei principali browser) ritengono attendibili solo i certificati concatenati a una CA radice di terze parti attendibile.

## Certificato personalizzato SSL di Tableau Server v2023.1

La funzione del certificato SSL personalizzato di TSM colma il divario di attendibilità consentendo agli amministratori di configurare il controller TSM con un certificato di identità concatenato a una CA radice di terze parti attendibile.

Esistono una serie di dettagli importanti da capire:

- L’attendibilità per il certificato SSL personalizzato di TSM viene convalidata durante la connessione con l’interfaccia utente Web di TSM.
- La convalida dell’attendibilità non viene tentata per lo scenario dell’interfaccia a riga di comando di TSM. Come descritto in precedenza, un attacco "man-in-the-middle" allo scenario dell’interfaccia a riga di comando non presenta un rischio credibile.
- Nella configurazione può essere inclusa la catena di certificati. La catena può presentare tutti i certificati firmati da CA intermedie. La catena può terminare in qualsiasi momento e si presume che tutti i certificati mancanti siano installati nell’archivio attendibilità del sistema operativo.

## Configurazione

Devi utilizzare l’interfaccia della riga di comando di TSM per configurare (o aggiornare) il certificato personalizzato SSL per TSM.

Consulta [tsm security custom-tsm-ssl enable](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#custom-tsm-ssl-enable).