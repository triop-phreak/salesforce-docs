---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8ab47b9117b6f7b2030b23b24176ada6737772cd546d0316da002627acd03bb
title: Server-gebeurtenismelding configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/email.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b50c7e26243ad25aa4543e6e1cbf112bbfa186757f1e679b2a83f5813cf444ae
description: Configure Tableau Server event notifications for content updates and other server events.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-gebeurtenismelding configureren

Een TSM-beheerder (Tableau Services Manager) kan Tableau Server configureren om meldingen voor de volgende gebeurtenissen toe te staan:

- Inhoudelijke updates
    - Extractfouten (standaard ingeschakeld)
    - Abonnementsweergaven voor gebruikers (standaard uitgeschakeld)
- Serverstatusmonitoring
    - Serverstatuswijzigingen (standaard uitgeschakeld)
    - Rapportage desktoplicentie (standaard uitgeschakeld)
- Schijfruimte
    - E-mailmeldingen wanneer de schijfruimte vooraf geconfigureerde drempelwaarden overschrijdt of daaronder blijft (standaard uitgeschakeld)
    - Gebruiksgeschiedenis vastleggen (standaard ingeschakeld)

**Opmerking:** u moet SMTP configureren voordat u abonnementen of meldingen kunt configureren. Zie [SMTP-instellingen configureren](https://help.tableau.com/current/server-linux/nl-nl/config_smtp.htm) voor meer informatie.

1. Open TSM in een browser:
    
    `https://<tsm-computer-name>:8850`.
    
    Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op Meldingen op het tabblad Configuratie en klik op Gebeurtenissen.
3. Configureer meldingsinstellingen voor uw organisatie:
    
    - Inhoudelijke updates
        - E-mails voor mislukte extractvernieuwingen verzenden
            
            Wanneer deze optie is ingeschakeld (standaard), kan een serverbeheerder configureren dat er e-mailmeldingen worden verzonden wanneer extractvernieuwingen mislukken. Deze berichten worden op siteniveau geconfigureerd, dus zelfs als deze optie is ingeschakeld, worden er geen berichten verzonden tenzij de optie Een e-mail naar eigenaren van databronnen en werkmappen verzenden wanneer geplande vernieuwingen mislukken is ingeschakeld voor een site (dit is standaard ingeschakeld). Zie [Planning van extractvernieuwing en foutmeldingen inschakelen](https://help.tableau.com/current/server-linux/nl-nl/schedule_enable.htm) voor details.
        - Gebruikers toestaan e-mails te ontvangen voor weergaven waarop ze zich hebben geabonneerd
            
            Wanneer deze optie is ingeschakeld (standaard is deze uitgeschakeld), kan een serverbeheerder een site configureren om abonnementsmails te verzenden. Deze e-mailberichten worden op siteniveau geconfigureerd en kunnen alleen worden geconfigureerd als deze optie is ingeschakeld. Zie [Een site voor abonnementen instellen](https://help.tableau.com/current/server-linux/nl-nl/subscribe.htm) voor details.
            
            Wanneer gebruikers zich abonneren op een werkmap of weergave, wordt er op geplande basis een momentopname van de weergave naar hen gemaild. Zo kunnen ze de nieuwste updates zien zonder dat ze zich hoeven aan te melden bij Tableau Server.
            
            Om gebruikers toe te staan pdf-renderings toe te voegen aan abonnementsmails, selecteert u Gebruikers mogen bijlagen aan abonnementsweergaven toevoegen.
    - Serverstatusmonitoring
        - E-mails verzenden voor Tableau Server-procesgebeurtenissen (herstel, uitval en failover)
            
            Tableau Server verstuurt een e-mailbericht wanneer de serverprocessen van data-engine, bestandsarchief, gateway of opslagplaats stoppen of opnieuw opstarten, of wanneer het oorspronkelijke Tableau Server-knooppunt stopt of opnieuw opstart.
            
            Als u een installatie met één server uitvoert (alle processen op dezelfde computer), worden statusmeldingen alleen verzonden wanneer Tableau Server actief is. Er worden geen meldingen verzonden bij uitval. Als u een gedistribueerde installatie uitvoert die is geconfigureerd voor failover, betekent een melding bij UITVAL dat de actieve opslagplaats of een data-engine-instantie is mislukt en de daaropvolgende melding bij HERSTEL betekent dat de passieve instantie (opslagplaats) of tweede instantie (data-engine) van dat proces het heeft overgenomen.
            
            **Opmerking:** Tableau Server is ontworpen om zichzelf te corrigeren. Als een service of proces niet meer reageert of uitvalt, probeert Tableau Server deze opnieuw te starten. Dit kan 15 tot 30 minuten duren. Daarom kan het contraproductief zijn om direct te reageren op service- of procesmeldingen, vooral in een installatie met redundante services die verzoeken kunnen verwerken terwijl er één opnieuw wordt gestart.
        - Tableau Desktop\-licentierapportage inschakelen
            
            Licentierapportagedata is afkomstig van Tableau Desktop en wordt naar Tableau Server verzonden. Wanneer deze optie is ingeschakeld, genereert en toont Tableau Server het beheerdersrapport voor Desktop-licentierapportage. Zie [Tableau Desktop-licentiegebruik](https://help.tableau.com/current/server-linux/nl-nl/adminview_desktop_license_usage.htm) voor informatie over het rapport.
        - Schijfruimte
            
            Schakel meldingen (waarschuwingen) in voor resterende schijfruimte op uw Tableau Server.
            
            - E-mails verzenden wanneer de ongebruikte schijfruimte onder de drempelwaarden komt
                
                U kunt Tableau Server configureren om e-mailmeldingen te verzenden wanneer het schijfruimtegebruik op een knooppunt een drempelwaarde overschrijdt of onder de drempelwaarde blijft. U kunt ook configureren hoe vaak drempelwaardemeldingen worden verzonden.
                
                Er zijn twee drempelwaarden die u moet instellen, Waarschuwingsdrempelwaarde en Kritieke drempelwaarde. Drempelwaarden worden uitgedrukt in een percentage van de resterende schijfruimte. De kritieke drempelwaarde moet lager zijn dan de waarschuwingsdrempelwaarde.
                
                U geeft ook de optie Om de hoeveel minuten moet een drempelwaardemelding worden verzonden? op. Hiermee wordt bepaald hoe vaak, in minuten, waarschuwingen en kritieke meldingen moeten worden verzonden. De standaardwaarde is 60 minuten.
            - Informatie over schijfruimtegebruik en drempelwaardeoverschrijdingen vastleggen voor gebruik in aangepaste beheerweergaven
                
                Wanneer u Tableau Server configureert om het schijfruimtegebruik vast te leggen, wordt informatie over de vrije schijfruimte opgeslagen in de opslagplaats en kunt u de gebruiksgeschiedenis bekijken via de beheerweergaven.
4. Klik op Lopende wijzigingen opslaan nadat u uw configuratiegegevens hebt ingevoerd.
5. Klik op Lopende wijzigingen boven aan de pagina:
    
    ![De werkbalk van Tableau Server Manager geeft aan dat er wijzigingen in behandeling zijn.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tsm-ui-pending-changes-btn.png)
6. Klik op Wijzigingen toepassen en opnieuw starten.

De verschillende hierboven beschreven meldingswaarden kunnen individueel worden ingesteld met de opdracht [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm#TSMSet). U kunt er ook voor kiezen om een .json-bestand te maken en alle configuratie-instellingen in één bewerking door te geven. Beide methoden worden in deze sectie beschreven.

### Meldingswaarden individueel instellen

In de volgende tabel worden de sleutel-/waardeparen weergegeven die worden toegeschreven aan de meldingsgebeurtenissen die eerder in dit onderwerp zijn beschreven. Gebruik de opdracht [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm#TSMSet) met de volgende syntaxis om één sleutel-/waardepaar in te stellen:

`tsm configuration set -k <config.key> -v <config_value>`

Voer de volgende opdracht uit om bijvoorbeeld meldingen over jobfouten in te schakelen:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><th>Optie voor melding</th><th>Sleutel</th><th>Waarde</th></tr><tr><td>Extractfouten of flowuitvoeringsfouten</td><td><code>backgrounder.notifications_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Abonnementsweergaven voor gebruiker inschakelen</td><td><code>subscriptions.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Pdf-bijlagen inschakelen voor abonnementen</td><td><code>subscriptions.attachments_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Maximale bijlagegrootte (MB) voor abonnementsmeldingen</td><td><code>subscriptions.max_attachment_size_megabytes</code></td><td>gehele waarde, standaard is <code>150</code></td></tr><tr><td>Serverstatus verandert</td><td><code>svcmonitor.notification.smtp.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Licentierapportage</td><td><code>features.DesktopReporting</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Drempelwaarden voor resterende ruimte: e-mailmeldingen inschakelen</td><td><code>storage.monitoring.email_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Drempelwaarden voor resterende ruimte: waarschuwingspercentage</td><td><code>storage.monitoring.warning_percent</code></td><td>gehele waarde, bijvoorbeeld <code>20</code></td></tr><tr><td>Drempelwaarden voor resterende ruimte: kritiek percentage</td><td><code>storage.monitoring.critical_percent</code></td><td>gehele waarde, bijvoorbeeld <code>15</code></td></tr><tr><td>E-mailinterval instellen</td><td><code>storage.monitoring.email_interval_min</code></td><td>gehele waarde in minuten, bijvoorbeeld <code>25</code></td></tr><tr><td>Gebruiksgeschiedenis vastleggen</td><td><code>storage.monitoring.record_history_enabled</code></td><td><code>true</code> | <code>false</code></td></tr></tbody></table>

Nadat u klaar bent met het instellen van de waarden, moet u de volgende opdracht uitvoeren:

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

### Alle meldingswaarden instellen met één .json-bestand

Om alle instellingen voor meldingen met één configuratie te maken, kunt u een .json-bestand doorgeven.

Kopieer en bewerk de volgende sjabloon om een bestand voor uw configuratie te maken.

{
  "configKeys": {
    "backgrounder.notifications\_enabled": true,
    "subscriptions.enabled": true,
    "subscriptions.attachments\_enabled": true,
    "subscriptions.max\_attachment\_size\_megabytes": 150,
    "svcmonitor.notification.smtp.enabled": true,
    "features.DesktopReporting": true,
    "storage.monitoring.email\_enabled": true,
    "storage.monitoring.warning\_percent": 20,
    "storage.monitoring.critical\_percent": 15,
    "storage.monitoring.email\_interval\_min": 25,
    "storage.monitoring.record\_history\_enabled": true
  }
}

Nadat u het bestand hebt opgeslagen, geeft u het door met de volgende opdracht:

`[tsm settings import](https://help.tableau.com/current/server-linux/nl-nl/cli_settings_tsm.htm#TSMSet) -f <path-to-file.json>`

Voer de volgende opdracht uit om wijzigingen toe te passen:

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.