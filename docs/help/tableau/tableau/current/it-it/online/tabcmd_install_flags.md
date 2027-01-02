---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fdff684fa91add2e5a4e0ed34a740507c54eea77301864c6fc4b211d36d4649
title: Switch e proprietà di installazione per tabcmd (Windows)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/it-it/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18ba41bd67234e7cfb6e60f548d5f7696dbde81465150a9ff544c52eb1e374ff
description: Reference for install switches and properties for tabcmd on Windows.
---
[Passa al contenuto principale](#main-content)

# Switch e proprietà di installazione per tabcmd (Windows)

**Importante:** tra agosto 2024 e marzo 2025, i siti Tableau Cloud sono stati sottoposti a migrazione a Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1). In seguito alla migrazione, tabcmd 1.0 non è più supportato. Pianifica la migrazione a tabcmd 2.0 il prima possibile per evitare eventuali problemi. Questo ritiro non ha alcun impatto su Tableau Server.

**Nota:** nella maggior parte dei casi, è necessario utilizzare l’utilità della riga di comando tabcmd 2.0 (tabcmd 2.0) con Tableau Cloud. Tabcmd 2.0 è disponibile in [Tableau tabcmd](https://tableau.github.io/tabcmd). Con questa nuova versione puoi eseguire comandi tabcmd in MacOS e Linux, autenticarti utilizzando token di accesso personali (PAT) e assicurare la conformità all’autenticazione a più fattori (MFA). La versione 2.0 sfrutta endpoint pubblici disponibili in Tableau Server Client (TSC) basato su Python.

Quando installi l’utilità della linea di comando di Tableau Server (tabcmd) versione 2019.4.0 o successiva dalla riga di comando di Windows, puoi utilizzare gli switch seguenti.

**Nota:** non sono disponibili switch equivalenti per la versione Linux del programma di installazione di tabcmd.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Switch</td><td>Descrizione</td><td>Commenti</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Esegui il programma di installazione per installare, riparare o disinstallare tabcmd oppure, con <code>/layout</code>, crea una copia locale completa del pacchetto di installazione nella directory specificata.</p></td><td>L’impostazione predefinita prevede l’installazione, la visualizzazione dell’interfaccia utente e tutti i prompt. Se durante una nuova installazione non specifichi una directory, verrà utilizzato il percorso <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>.</td></tr><tr><td><code>/passive</code></td><td><p>Esegui il programma di installazione con l’interfaccia utente minima e nessun prompt.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Esegui l’installazione in modalità completamente silenziosa e automatica. Non viene visualizzata alcuna interfaccia utente o prompt.</p></td><td><p class="note"><b>Nota:</b>&nbsp;utilizza <code>/silent</code> o <code>/quiet</code>, non entrambi.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Esegui il programma di installazione senza riavviare Windows, anche se è necessario un riavvio.</p></td><td><p class="note"><strong>Nota:</strong>&nbsp;in alcuni rari casi, non è possibile evitare il riavvio, anche quando si utilizza questa opzione. Questo in genere si verifica quando è stato saltato un precedente riavvio del sistema, ad esempio durante l’installazione di altri software.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Registra le informazioni nel percorso e nel file specificato.</p><p>Per impostazione predefinita, i file di log vengono creati nella cartella <code>%TEMP%</code> dell’utente con una convenzione di denominazione simile a <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Se non viene specificata alcuna posizione del file, il file di log viene scritto nella cartella TEMP dell’utente (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>). Controlla che questo file di log non presenti errori dopo l’installazione.</p><p>Esempio: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Proprietà</td><td>Descrizione</td><td>Commenti</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Accetta il Contratto di licenza con l’utente finale (EULA). Necessario per l’installazione in modalità non interattiva, silenziosa e passiva. 1 = dai il consenso per l’EULA, 0 = nega il consenso per l’EULA.</td><td><p>Se non viene incluso quando utilizzi <code>/silent</code>, <code>/quiet</code> o <code>/passive</code>, il programma di installazione avrà esito negativo.</p><p>Se incluso ma impostato su 0, il programma di installazione avrà esito negativo.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Installa tabcmd nella posizione di installazione non predefinita specificata.</td><td><p>Specifica la posizione in cui installare tabcmd. Se non utilizzato, tabcmd viene installato in <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Esempio: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>