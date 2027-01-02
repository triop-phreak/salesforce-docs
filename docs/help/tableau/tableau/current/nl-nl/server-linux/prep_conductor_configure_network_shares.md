---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e81c428d89043f5da3001f523cc49d2c9e9b50a7b0c0ef4f5919b379eb9a6d87
title: "Stap 4: invoer- en uitvoerlocaties in een acceptatielijst opnemen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_configure_network_shares.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_configure_network_shares.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78a2ebc2186c75b999ec1aa74805c2571ceef706645b14a42dd72d238ac5904a
description: Safe list network input and output locations for Tableau Prep flows.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 4: invoer- en uitvoerlocaties in een acceptatielijst opnemen

In dit onderwerp worden de regels beschreven die van toepassing zijn op deze functie en hoe u de directory's in uw netwerk in een acceptatielijst opneemt.

Verbindingen voor de flowinvoer en -uitvoer moeten mogelijk verbinding maken met databases of bestanden in de directory's op uw netwerk. U moet een acceptatielijst maken voor de directory's waartoe u toegang wilt verlenen. Invoer- en uitvoerverbindingen mogen alleen verbinding maken met data op de locaties die zijn opgenomen in de acceptatielijst. Standaard zijn er geen verbindingen toegestaan.

**Opmerking**: u kunt de flows en alle data die in het flowbestand (tflx) zijn ingesloten, nog steeds naar Tableau Server publiceren, maar de flow kan niet worden uitgevoerd als de directory's niet zijn opgenomen in de acceptatielijst van uw organisatie.

## Invoer- en uitvoerlocaties in een acceptatielijst opnemen

Bij het configureren van deze instelling zijn de volgende regels van toepassing. Deze moeten in acht worden genomen:

- De directorypaden moeten toegankelijk zijn voor Tableau Server. Deze paden worden geverifieerd tijdens het opstarten van de server en tijdens de uitvoering van flows en worden **niet** geverifieerd op het moment dat de flow naar Tableau Server wordt gepubliceerd.
- Als de flow data leest uit of schrijft naar een .hyper-bestand op een netwerkshare, voeg dan het pad naar de directory toe aan de native\_api.allowed\_paths-toelatingslijst. Zie [tsm configuration set-opties](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#nativeapiallowedpaths) voor meer informatie.
- Netwerkdirectorypaden moeten absoluut zijn en mogen geen jokertekens of andere symbolen bevatten die paden doorkruisen. `\\myhost\myShare\*` **of** `\\myhost\myShare*` zijn bijvoorbeeld ongeldige paden en zouden ertoe leiden dat alle paden niet zijn toegestaan. De juiste manier om elke map onder _myShare_ in een acceptatielijst op te nemen, is `\\myhost\myShare` **of** `\\myhost\\myShare\`.
    
    **Opmerking:** de configuratie `\\myhost\myShare` staat `\\myhost\myShare1` niet toe. Als u beide mappen in een acceptatielijst wilt opnemen, moet u ze in de lijst opnemen als \\\\myhost\\myShare; \\\\myhost\\myShare1.
- **Windows:**
    
    - De waarde kan zijn: `*`, (bijvoorbeeld `tsm configuration set -k maestro.input.allowed_paths -v "*"`), om elke netwerkdirectory toe te staan of een opgegeven lijst met netwerkdirectorypaden, gescheiden door een puntkomma (**;**). Als u een lijst met directorypaden opgeeft, zorg er dan voor dat u specifieke directory's opgeeft en niet de hoofdmap van de bestandsshare.
    - Als het pad spaties of speciale tekens bevat, moet u enkele of dubbele aanhalingstekens gebruiken. Of u enkele of dubbele aanhalingstekens gebruikt, hangt af van de shell die u gebruikt.
    - Er zijn geen lokale directorypaden toegestaan, zelfs niet als de waarde is ingesteld op `*`.
    - Als u de uitvoerflow wilt opslaan op een netwerkshare, moet u eerst: [een Uitvoeren als gebruiker-serviceaccount configureren](https://help.tableau.com/current/server/nl-nl/runas_acct.htm) in Tableau Server. U kunt met het standaardsysteemaccount geen flows opslaan op een netwerkshare. Configureer vervolgens de doeldirectory op de netwerkshare voor machtigingen voor volledig beheer voor het Uitvoeren als gebruiker-account dat u hebt gemaakt.
        
        Afhankelijk van de manier waarop uw organisatie geneste mapmachtigingen beheert, moet u mogelijk aanvullende machtigingen in de mappenhiërarchie toekennen, met minimaal de machtigingen Lezen, Schrijven, Uitvoeren, Verwijderen en Map weergeven, om het Uitvoeren als gebruiker-account toegang te geven tot de doelmap.
- **Linux:**
    
    - De waarde kan zijn: `*`, (bijvoorbeeld `tsm configuration set -k maestro.input.allowed_paths -v "*"`). Dit betekent dat elk pad, inclusief lokale paden (met uitzondering van enkele systeempaden die zijn geconfigureerd met ‘native\_api.internal\_disallowed\_paths;’) of een lijst met paden, gescheiden door een puntkomma (**;**), kan worden gebruikt.
    - U moet een kernelversie gebruiken die minimaal versie 4.7 moet zijn. Het opnemen van paden vanuit of naar een netwerkshare in een acceptatielijst wordt niet ondersteund in kernelversies lager dan 4.7. Bij lagere versies kon Hyper de bestanden niet uitvoeren wanneer de uitvoer naar een netwerkshare werd geschreven. Hierdoor mislukten de flows tijdens runtime. In eerdere versies mislukte de uitvoering van flows bij het lezen van invoerbestanden van een netwerkshare. Als u de kernelversie wilt controleren, typt u in de Linux-terminal de opdracht `uname -r`. Hiermee wordt de volledige versie weergegeven van de kernel die u op uw Linux-computer gebruikt. Houd er rekening mee dat Red Hat Enterprise Linux kernelversie 4.7 en hoger alleen beschikbaar is met Red Hat Enterprise Linux versie 8.
    - Als u de flowuitvoer wilt opslaan op een netwerkshare, moet aan het lokale Linux-account dat toegang heeft tot Tableau Server-resources, machtigingen voor volledig beheer worden toegekend voor de doeldirectory op de netwerkshare. Als een pad zowel op de lijst met toegestane flows als op de lijst internal\_disallowed staat, heeft internal\_disallowed voorrang.  
        De koppelpunten voor zowel invoer- als uitvoerpaden die door flows worden gebruikt, moeten worden geconfigureerd met behulp van de configuratiesleutel `native_api.unc_mountpoints`. Bijvoorbeeld:  
        `tsm configuration set -k native_api.unc_mountpoints -v 'mountpoints'`  
        Lees in het Tableau Knowledge Base-artikel [Tableau Server in Linux: verbinding maken met een gedeelde directory in Windows](https://kb.tableau.com/articles/howto/tableau-server-on-linux-how-to-connect-to-a-windows-shared-directory?lang=nl-nl) hoe u dit configureert.

Maak met de volgende opdrachten een lijst met toegestane netwerkdirectorypaden:

**Voor invoerverbindingen:**

`tsm configuration set -k maestro.input.allowed_paths -v your_networkdirectory_path_1;your_networkdirectory_path_2`

`tsm pending-changes apply`

**Voor uitvoerverbindingen:**

`tsm configuration set -k maestro.output.allowed_paths -v your_networkdirectory_path_1;your_networkdirectory_path_2`

`tsm pending-changes apply`

> [!IMPORTANT]
> 
> Belangrijk:  
> Door deze opdrachten wordt bestaande informatie overschreven en vervangen door de nieuwe informatie die u hebt opgegeven. Als u een nieuwe locatie aan een bestaande lijst wilt toevoegen, moet u een lijst opgeven met alle locaties (bestaande en de nieuwe locatie die u wilt toevoegen). Gebruik de volgende opdrachten om de huidige lijst met invoer- en uitvoerlocaties te bekijken:  
>   
> `tsm configuration get -k maestro.input.allowed_paths   tsm configuration get -k maestro.output.allowed_paths`  

## Volgende stap

[Stap 5: optionele serverconfiguratie](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_config_server_optional.htm)

### Wie kan dit doen?

In Windows kunnen leden van de beheerdersgroep voor de lokale computer _tsm_\-opdrachten uitvoeren.

In Linux kunnen leden van de **tsmadmin**\-groep _tsm_opdrachten uitvoeren. De **tsmadmin**\-groep kan worden geconfigureerd met behulp van de instelling _tsm.authorized.groups_.