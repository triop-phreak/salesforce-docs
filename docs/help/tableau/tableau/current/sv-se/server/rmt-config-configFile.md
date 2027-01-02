---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27caea8faf25c969b759d90ae389e5654ed19d9e9251a69883274353937b5a16
title: Primär konfigurationsfil
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-config-configFile.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-config-configFile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14741334b3b4b4453a6c2d218e110c57154dccf7a7c8f518e142ccdfde490858
description: Configure RMT Server options using the configuration file.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurationsfil för RMT-server

Det här ämnet beskriver de konfigurationsalternativ som du kan använda med hjälp av konfigurationsfilen. För att göra detta med webbgränssnittet, se [Resource Monitoring Tool Serverkonfiguration](https://help.tableau.com/current/server/sv-se/rmt-config-configGui.htm).

I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Vi behåller den befintliga terminologin eftersom ändrade villkor på vissa platser kan orsaka en brytande förändring. Därför kan du fortsätta att se villkoren i CLI-kommandon och -alternativ, installationsmappar, konfigurationsfiler och andra instanser. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

Konfigurationsfilen finns på `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\master\config\config.json`. Denna sökväg kan variera beroende på din installation.

**Obs!** Konfigurationsvärden sparas i konfigurationsfilen. Ändringar kan göras direkt till denna fil, men det är bättre att använda konfigurationsalternativen i användargränssnittet och kommandoradsverktyget `rmtadmin`. Ändringar av konfigurationsfilen kräver en omstart.

Du måste starta om RMT-servern efter att du har gjort ändringar i konfigurationsfilen.

## Datalagring

Som standard lagrar Resource Monitoring Tool två veckors detaljerade data och tio års aggregerade rapporteringsdata.

Detta är konfigurerbart. Här är ett exempel på kodavsnitt som definierar inställningarna för datalagring:

```
{  
  "db":  {  
    "cleanup":  {  
      "afterDays":  14,  
      "aggregate":  {  
        "afterDays":  3650  
      }  
    }  
  }  
}
```

### SMTP-konfiguration

Ett exempel på `config.json` kodavsnitt som definierar SMTP-informationen:

```
{  
  "smtp":  {  
    "server":  "localhost",  
    "port":  25,  
    "username":  "my-username",  
    "password":  "my-password",  
    "requireSSL":  true  
  }  
}
```

Den fullständiga listan över konfigurationsvärden finns tillgänglig i avsnittet om konfiguration av `smtp`:

| Nyckel | Datatyp | Krävs? | Beskrivning |
| --- | --- | --- | --- |
| `server` | Sträng | Valfritt | SMTP-servern att använda. Standardvärde: `localhost` |
| `port` | Nummer | Valfritt | SMTP-serverns portnummer. Standardvärde: `25` |
| `username` | Sträng | Valfritt | Användarnamnet som ska användas om autentisering krävs av servern. |
| `password` | Sträng | Valfritt | Lösenordet som ska användas om autentisering krävs av servern. |
| `requireSSL` | Booleskt | Valfritt | `true` om din SMTP-server kräver SSL, annars `false`. Standardvärde: `false` |

## Meddelandekonfiguration

Ett exempel på `config.json` kodavsnitt som definierar meddelandeinformationen:

```
{  
  "notifications":  {  
    "email":  {  
      "from":  "sender@domain.com",  
      "to":  "recipient1@domain.com,recipient2@domain.com"  
    }  
  }  
}
```

Global meddelandeinformation (som visas ovan) kan åsidosättas per miljö i avsnittet `environments`:

```
{  
  "environments":  {  
    "Environment1":  {  
      "notifications":  {  
        "email":  {  
          "from":  "sender@domain.com",  
          "to":  "recipient1@domain.com,recipient2@domain.com"  
        }  
      }  
    }  
  }  
}
```

Den fullständiga listan över konfigurationsvärden finns tillgänglig i avsnittet om konfiguration av `notifications.email`:

| Nyckel | Datatyp | Krävs? | Beskrivning |
| --- | --- | --- | --- |
| `from` | Sträng | Obligatoriskt | Avsändarens e-postadress. |
| `to` | Sträng | Obligatoriskt | Mottagarens e-postadress(er). Flera adresser måste separeras med kommatecken eller semikolon. |
| `minimumIncidentSeverity` | Sträng | Valfritt | Händelses minsta allvarlighetsgrad vid vilken e-postmeddelanden kommer att skickas. Standardvärde: `critical`. Se även [Tableau Resource Monitoring Tool – Incidenter](https://help.tableau.com/current/server/sv-se/rmt-incidents-index-incidents.htm). |

## Histogramkonfiguration

Gränserna som används för att generera histogram i webbgränssnittet kan konfigureras med en matris av värden som representerar varje gräns.

Den fullständiga listan över konfigurerbara histogram i avsnittet `monitoring.histograms`:

| Nyckel | Datatyp | Krävs? | Beskrivning |
| --- | --- | --- | --- |
| `viewLoadDuration` | Matris med nummer | Valfritt | Histogramgränserna för vybelastningar. Värden anges i millisekunder. Standardvärde: `[1000, 3000, 6000, 10000]` |
| `externalDataRequestDuration` | Matris med nummer | Valfritt | Histogramgränserna för externa dataförfrågningar. Värden anges i millisekunder. Standardvärde: `[1000, 3000, 6000, 10000]` |
| `backgroundTaskDuration` | Matris med nummer | Valfritt | Histogramgränserna för bakgrundsuppgifter. Värden anges i millisekunder. Standardvärde: `[60000, 300000, 600000, 1800000]` |

Som ett exempel, för att använda följande histogram-buckets för allt på global nivå:

- ≤ 1 sekund
- \> 1 sekund och ≤ 10 sekunder
- \> 10 sekunder och ≤ 30 sekunder
- \> 30 sekunder

Konfigurationen ser ut så här:

```
{  
  "monitoring":  {  
    "histograms":  {  
      "viewLoadDuration":  [1000,  10000,  30000],  
      "externalDataRequestDuration":  [1000,  10000,  30000],  
      "backgroundTaskDuration":    [1000,  10000,  30000]  
    }  
  }  
}
```

Histogramgränser kan också ställas in per miljö. Som ett exempel, för en miljö vars identifierare är ”iscensättningsmiljö”, för att använda följande vyhistogram-buckets:

- ≤ 2,5 sekunder
- \> 2,5 sekunder och ≤ 5 sekunder
- \> 5 sekunder och ≤ 30 sekunder
- \> 30 sekunder och ≤ 1 minut
- \> 1 minut och ≤ 10 minuter
- \> 10 minuter

Konfigurationen ser ut så här:

```
{  
  "environments":  {  
    "staging-environment":  {  
      "monitoring":  {  
        "histograms":  {  
          "viewLoadDuration":  [2500,  5000,  30000,  60000,  600000]  
        }  
      }  
    }  
  }  
}
```

Den ”iscensatta miljön” skulle återgå till den globala histogramkonfigurationen för bakgrundsaktiviteter.

## Lägsta TLS-version

RMT kommer att använda en säker version av TLS för att kryptera trafik som standard. Den lägsta standardversionen är 1.2, men om du har specifika säkerhetskrav som kräver att äldre versioner av TLS inaktiveras kan du ändra avsnittet `server.minimumTlsVersion` i konfigurationsfilen för att tillämpa en annan lägsta TLS-version, så som visas i exemplet nedan där den lägsta versionen är inställd på 1.3. Listan med giltiga värden för `minimumTlsVersion` definieras i [SslProtocols from .Net Core](https://learn.microsoft.com/en-us/dotnet/api/system.security.authentication.sslprotocols?view=net-8.0 "SslProtocols Enum") (på engelska).

```
"server":  {  
  "url":  "https://rmtserver:443",  
  "https":  {
    "enforce":  true,
    "certificate":  {  
      "mode":  Default,  
      "local":  {  
        "name":  null,
        "password":  null      
       },
      "store":  {
        "certificateThumbprint":  ""}  
     }, 
     "minimumTlsVersion":  "Tls13"
   },
```

### Händelsekonfiguration

Se [Händelser](https://help.tableau.com/current/server/sv-se/rmt-incidents-index-incidents.htm) för information om vilka händelsealternativ som finns tillgängliga och hur de konfigureras.

### RMT ServerLogging

Se [Loggfiler för Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-admin-logs.htm).

## Agent

Agenttjänstens konfigurationsfil finns på `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent\config\config.json`. Denna sökväg kan variera beroende på din installation.

Du måste starta om agenttjänsten efter att du har gjort ändringar i konfigurationsfilen.

### Detektering av Tableau Server

I nästan alla situationer kommer agenter automatiskt att upptäcka Tableau Server-installationen och ingen konfiguration behövs utöver standard [agents installationsprocess](https://help.tableau.com/current/server/sv-se/rmt-admin-installation.htm#agent-setup). Om så önskas kan du dock konfigurera Tableau Server-informationen manuellt genom `config.json`\-filen.

Ett exempel på `config.json` kodavsnitt som definierar den Tableau Server-information som behövs för att köra agenten:

```
{  
  "agent":  {  
    "tableauServer":  {  
      "override":  true,  
      "productVersion":  2021.4,  
      "applicationDirectory":  "C:\\Tableau\\Tableau Server\\2021.4"  
    }  
  }  
}
```

Snedstreck ska undvikas enligt ovan för JSON-formatet.

Den fullständiga listan över konfigurationsvärden finns tillgänglig i avsnittet om konfiguration av `agent.tableauServer`:

| Nyckel | Datatyp | Krävs? | Beskrivning |
| --- | --- | --- | --- |
| `applicationDirectory` | Sträng | Obligatoriskt | Rotkatalogen för programmet Tableau Server. |
| `dataDirectory` | Sträng | Valfritt | Katalogen för att hämta Tableau Server-datafiler. |
| `override` | Booleskt | Valfritt | `true` för att konfigurationsvärdena ska ha företräde framför alla automatiskt detekterade värden. `false` för att konfigurationsvärdena ska fungera som en reserv till de automatiskt detekterade värdena. |
| `productVersion` | Nummer | Obligatoriskt | Versionsnumret för Tableau Server. |

### Agentloggning

Se [Loggfiler för Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-admin-logs.htm).

## Gemensamma

Gemensamma konfigurationsvärden finns i både RMT Server och agentprogram. Se programspecifika avsnitt för vägledning om att hitta konfigurationsfilen.

Du måste starta om programtjänsten efter att du har gjort ändringar i konfigurationsfilen.

## Krypterade meddelanden

För att aktivera krypterade meddelanden måste RabbitMQ-servern först konfigureras för att tillåta TLS. Se administratörsguiden för [Krypterad datainsamling](https://help.tableau.com/current/server/sv-se/rmt-admin-encrypted-data-collection.htm) för mer information.

Vid inställning av RMT Server eller agent(er) för krypterade meddelanden:

- Både flaggan `enabled` och `certificateHostName` måste konfigureras för att kryptering ska aktiveras.
- Variabeln `certificateHostName` måste matcha det kanoniska namnet (CN=) på servercertifikatet, annars misslyckas anslutningen.
- Inställningen `port` i avsnittet `mq` kommer sannolikt att behöva ändras baserat på den TLS-port du konfigurerat för RabbitMQ.

```
{  
  "mq":  {  
    "port":  5671,  
    "tls":  {  
      "enabled":  true,  
      "certificateHostName":  "foo"  
    }  
  }  
}
```

Den fullständiga listan över konfigurationsvärden finns tillgänglig i avsnittet om konfiguration av `mq.tls`:

| Nyckel | Datatyp | Krävs? | Beskrivning |
| --- | --- | --- | --- |
| `enabled` | Booleskt | Valfritt | `true` aktiverar TLS-kryptering för meddelandeanslutningar. `false` använder okrypterade anslutningar för meddelanden. Standardvärde: `false` |
| `certificateHostName` | Sträng | Valfritt | `certificateHostName` MÅSTE matcha det kanoniska namnet (EN=) på servercertifikatet annars kommer anslutningen att misslyckas. Standardvärde: `""` |

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.