---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d10e9026acc045f95e537851650bf1e8822bd0929a0e30f6d41226c7c261d99
title: Autenticazione attendibile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/trusted_auth.md
canonical_url: https://help.tableau.com/current/server/it-it/trusted_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6265749f5614ab4bbe6f814a0880bd2cf8d435330178383838641adc81abba81
description: Understand and set up trusted authentication for embedded views.
---
[Passa al contenuto principale](#main-content)

# Autenticazione attendibile

Quando si incorporano le viste di Tableau Server in pagine Web, tutti coloro che visitano la pagina devono essere utenti provvisti di licenza in Tableau Server. Quando gli utenti visitano la pagina, viene loro richiesto di accedere a Tableau Server prima di poter visualizzare la vista. Se disponi già di un modo per autenticare gli utenti nella pagina Web o all’interno dell’applicazione Web, puoi evitare questo prompt consentendo agli utenti di non dover effettuare l’accesso due volte impostando l’autenticazione attendibile.

L’autenticazione attendibile significa semplicemente che è stata impostata una relazione di trust tra Tableau Server e uno o più server Web. Quando Tableau Server riceve richieste provenienti da questi server Web attendibile, presuppone che il server Web abbia gestito l’autenticazione necessaria.

Se il server Web utilizza SSPI (Security Support Provider Interface), non è necessario configurare l’autenticazione attendibile. Puoi incorporare le viste e gli utenti potranno accedere in modo sicuro ad esse fintanto che sono utenti di Tableau Server con licenza e membri di Active Directory.

**Nota:** i browser client devono essere configurati per [consentire i cookie di terze parti](https://help.tableau.com/current/server/it-it/trusted_auth_trouble_cookie.htm) se desideri utilizzare l’autenticazione attendibile con le viste incorporate.

## Funzionamento dell’autenticazione attendibile

Il diagramma seguente descrive come funziona l’autenticazione attendibile tra il Web browser del client, i server Web e Tableau Server.

![Un diagramma che illustra il flusso di dati tra server Web, Tableau Server e un browser Web client.](/tableau/current/it-it/server/it-it/Img/trusted_auth_666x421.png)

![Cerchio blu con un numero 1 di colore bianco al centro.](/tableau/current/it-it/server/it-it/Img/1ball.png)**Utente visita la pagina Web**: quando un utente visita la pagina Web con la vista di Tableau Server incorporata, la pagina Web invia una richiesta GET al server Web per l’HTML di quella pagina.

![Cerchio blu con un numero 2 di colore bianco al centro.](/tableau/current/it-it/server/it-it/Img/2ball.png)**POST del server Web su Tableau Server**: il server Web invia una richiesta POST al Tableau Server attendibile (ad esempio `https://<server_name>/trusted`, , non `https://<server_name>`). La richiesta POST deve avere un parametro `username`. Il valore `username` deve essere il nome utente per un utente di Tableau Server con licenza. Se Tableau Server ospita più siti e la vista è in un sito diverso dal sito predefinito, la richiesta POST deve includere anche un parametro `target_site`.

![Cerchio blu con un numero 3 di colore bianco al centro.](/tableau/current/it-it/server/it-it/Img/3ball.png)**Tableau Server crea un ticket**: Tableau Server controlla l’indirizzo IP o il nome host del server Web (192.168.1.XXX nel diagramma precedente) che ha inviato la richiesta POST. Se il server Web è elencato come host attendibile, Tableau Server crea un ticket sotto forma di stringa univoca. I ticket devono essere riscattati entro tre minuti dopo che sono stati rilasciati. Tableau Server risponde alla richiesta POST con quel ticket. In alternativa, se si verifica un errore e il ticket non può essere creato, Tableau Server risponde con il valore `-1`. Il server deve avere un indirizzo IPv4. Gli indirizzi IPv6 non sono supportati. Per maggiori informazioni, consulta [Tableau Server restituisce un valore del ticket pari a -1](https://help.tableau.com/current/server/it-it/trusted_auth_trouble_1return.htm).

![Cerchio blu con un numero 4 di colore bianco al centro.](/tableau/current/it-it/server/it-it/Img/4ball.png)**Il server Web passa l’URL al browser**: il server Web decrittografa l’URL per la vista e lo inserisce nel codice HTML per la pagina. Il ticket è incluso (ad esempio, `https://<server_name>/trusted/<unique_ticket>/views/<view_name>`). Il server Web passa il codice HTML al Web browser del client.

![Cerchio blu con un numero 5 di colore bianco al centro.](/tableau/current/it-it/server/it-it/Img/5ball.png)**Richieste del browser visualizzate da Tableau Server**: il browser Web del client invia una richiesta GET a Tableau Server che include l’URL con il ticket.

![Cerchio blu con un numero 6 di colore bianco al centro.](/tableau/current/it-it/server/it-it/Img/6ball.png)**Tableau Server riscatta il ticket**: Tableau Server riscatta il ticket, crea una sessione, registra l’utente, rimuove il ticket dall’URL e invia l’URL finale per la vista incorporata al client. I ticket attendibili possono essere riscattati solo per le viste.

La sessione consente all’utente di accedere a qualsiasi vista che l’utente avrebbe se avesse effettuato l’accesso al server. Nella configurazione predefinita gli utenti autenticati con ticket attendibili dispongono di accesso limitato, in modo che solo le viste siano disponibili. Non possono accedere a cartelle di lavoro, pagine di progetto o altro contenuto ospitato nel server.

Per modificare questo comportamento, vedi l’opzione `wgserver.unrestricted_ticket` in [wgserver.unrestricted\_ticket](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm#unrestricted_tickets).

## Come viene archiviato un ticket attendibile?

Tableau Server archivia i ticket attendibili nel repository di Tableau Server utilizzando la procedura seguente:

1. Server Tableau genera un ticket in due parti: la prima parte è un ID univoco con codifica Base64 (UUID) e la seconda parte è una stringa segreta casuale di 24 caratteri.
2. Tableau Server genera un hash per la stringa segreta e la archivia con l’ID univoco nel repository- La generazione di un hash prende la stringa segreta come input e utilizza un algoritmo per calcolare una stringa univoca. Questa stringa univoca protegge la sicurezza della stringa segreta da utenti non autorizzati.
3. Tableau Server invia lo UUID Vase64 e la stringa di 24 caratteri originale al client.
4. Il client restituisce lo UUID Base64 e la stringa segreta di 24 caratteri originale a Tableau Server come parte della richiesta di una vista.
5. Tableau Server individua la coppia di stringhe con lo UUID Base64 e quindi genera l’hash della stringa segreta per verificare che corrisponda all’hash memorizzato nel repository.

Questo processo garantisce che il contenuto di qualsiasi ticket attendibile archiviato in Tableau Server non possa essere utilizzato per rappresentare utenti o accedere al contenuto protetto dall’autenticazione. Poiché tuttavia il ticket attendibile completo viene inviato su HTTP tra Tableau Server e il client, il processo si basa sulla trasmissione sicura e crittografata dei dati HTTP. È pertanto consigliabile distribuire i ticket attendibili solo su SSL/TLS o un altro livello di crittografia di rete.

## Altri articoli in questa sezione