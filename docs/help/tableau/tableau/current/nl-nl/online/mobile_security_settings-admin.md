---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9b4f9a95a39302dd5feb6aaba39a85de45f8f2734fa7c8fc1a8229b4e420903
title: Beveiligingsinstellingen voor de Tableau Mobile-app
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/online/nl-nl/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d8978b94bdd118e7ff4d736b470135e0af95c8426cf76a6db04434ac87645e5
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Beveiligingsinstellingen voor de Tableau Mobile-app

Het Tableau Cloud\-beveiligingsbeleid aanpassen voor de Tableau Mobile-app. Met dit beleid kunt u uw data veilig houden door te controleren of mobiele apparaten zijn getroffen en door bepaalde interacties met de Tableau Mobile app te beperken.

Het beleid is alleen van toepassing op de standaardversie van Tableau Mobile, niet op de MAM-versies van de app. Als u een MAM-app hebt geïmplementeerd, gebruikt u de die specifiek voor Tableau Mobile gelden, naast uw MAM-systeeminstellingen, om de app te beveiligen.

## Beveiligingsinstellingen

Configureer de beveiligingsinstellingen voor Tableau Mobile op de pagina met site-instellingen voor Tableau Cloud of via de REST API. Zie [Referentie voor mobiele instellingen](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_mobile_settings.htm) in de Tableau REST API-hulp voor meer informatie over de REST API.

Voor toegang tot de pagina met site-instellingen:

1. Meld u aan bij uw Tableau Cloud site als beheerder.
2. Selecteer in het navigatiedeelvenster de optie Instellingen.
3. Selecteer het tabblad Mobiel .

Vanaf december 2022 zijn er -instellingen beschikbaar met betrekking tot de beveiliging van mobiele apparaten.

Deze instellingen omvatten het detecteren van de volgende omstandigheden:

- Jailbreak-detectie
    
    Deze instelling is standaard ingeschakeld bij het niveau Kritiek en detecteert of de app wordt uitgevoerd op een apparaat dat jailbroken of geroot is.
- Malware-detectie (alleen Android-apparaten)
    
    Deze instelling is standaard ingeschakeld bij het niveau Kritiek en detecteert of het apparaat malware bevat.
    
    > [!IMPORTANT]
    > 
    > Vanaf september 2025 biedt Tableau Mobile geen ondersteuning meer voor de instelling voor malwaredetectie. In september 2025 is de instelling voor malwaredetectie verwijderd van de instellingenpagina van Tableau Cloud en van Tableau Server in Tableau Server-versie 2025.2.3. Configuratie van de instelling voor malwaredetectie in eerdere versies van Tableau Server heeft geen effect op de Tableau Mobile-app.
- Maximumaantal dagen offline zonder vernieuwen van beleid
    
    Deze instelling is standaard ingeschakeld bij het niveau Kritiek met een standaardmaximum van 14 dagen. Hiermee wordt bepaald of de app kan worden gebruikt op een apparaat dat langer offline is geweest (en dus zonder dat het beleid is vernieuwd) dan het geconfigureerde maximum.
- Debuggen voorkomen
    
    Deze instelling is standaard ingeschakeld en kan niet worden uitgeschakeld. Hiermee wordt gedetecteerd of er een debugger op het apparaat is aangesloten.
- Schermdelen en screenshots (alleen Android-apparaten)
    
    Deze instelling is standaard ingeschakeld en bepaalt of een gebruiker van de Tableau Mobile-app schermafbeeldingen kan delen of schermdeling kan gebruiken met de app.

U kunt het urgentieniveau voor de instelling van Jailbreak-detectie wijzigen:

- **Waarschuwen**: zorgt dat het beleid wordt afgedwongen en toon een blokkeringsbericht dat kan worden gesloten als het beleid mislukt.
- **Fout**: zorgt dat het beleid wordt afgedwongen en toont, als dit mislukt, een blokkeringsbericht totdat het probleem is opgelost.
- **Kritiek**: dwingt het beleid af. Als dit mislukt, wordt een blokkeringsbericht getoond en beslist de app hoe het afmelden/wissen van sessies via de providers moet worden afgehandeld. Dit is de standaardinstelling.