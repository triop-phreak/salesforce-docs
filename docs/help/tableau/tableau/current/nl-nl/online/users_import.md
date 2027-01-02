---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43128de060e83c89eaa298e1eafe00f9c994f7e676741736ae324b85351ad5c9
title: Gebruikers importeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/users_import.md
canonical_url: https://help.tableau.com/current/online/nl-nl/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ce3c5c1e19f10a05ec5603ba953e66487406dd052adf8b2711b0bdfdf879d30
description: Import users to a Tableau Cloud site from a CSV file.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers importeren

Om het proces van het toevoegen van gebruikers aan een site te automatiseren, kunt u een csv-bestand maken met gebruikersinformatie en het bestand vervolgens importeren. Wanneer u het csv-bestand importeert, geeft u ook het verificatietype van de gebruikers op.

Dit onderwerp is bedoeld voor sitebeheerders. Hierin wordt besproken hoe u gebruikers in een bepaalde site kunt importeren. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor informatie over het als cloudbeheerder importeren van gebruikers op tenantniveau in Tableau Cloud Manager.

**Opmerking:** in dit onderwerp worden de stappen voor het importeren beschreven, ervan uitgaande dat u het csv-bestand al hebt gemaakt. Als u het bestand nog niet hebt aangemaakt, bekijkt u [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/online/nl-nl/csvguidelines.htm) voor een lijst met bestandsindelingsvereisten en importopties.

## Gebruikers toevoegen vanuit een csv-bestand

1. Wanneer u bent aangemeld bij de site van Tableau Cloud, selecteert u **Gebruikers**.
2. Klik op Gebruikers toevoegen en klik op Gebruikers importeren uit bestand.
    
    ![Een sitebeheerder kan gebruikers toevoegen via e-mail of importeren vanuit een bestand.](/tableau/current/nl-nl/online/nl-nl/Img/users_add_online.png)
    
    De opties die u in het dialoogvenster Gebruikers importeren hebt, zijn afhankelijk van de manier waarop gebruikers zich aanmelden bij de site.
3. Als u nog geen verificatieconfiguratie op de site hebt gemaakt of ingeschakeld, gaat u naar de volgende stap.
    
    Als u een verificatieconfiguratie op de site hebt gemaakt of ingeschakeld, kunt u één verificatiemethode selecteren voor de nieuwe gebruikers.
    
    - Selecteer de verificatiemethode als u Google-, OIDC-, SAML- of Salesforce-verificatie hebt gemaakt en ingeschakeld, en wilt dat de geïmporteerde gebruikers zich bij Tableau Cloud aanmelden via die externe identiteitsprovider (IdP).
    - Selecteer Tableau met MFA als u wilt dat deze gebruikers de standaardverificatie voor gebruikersnaam (e-mailadres) en wachtwoord krijgen.
4. Klik voor Bestandsnaam op Bladeren, navigeer naar het csv-bestand en klik op **Openen**.
5. Om accountspecifieke informatie te zien, selecteert u Details weergeven.
    
    Om verder te gaan, klikt u op Gebruikers importeren en vervolgens op Afsluiten in het laatste dialoogvenster.
    
    Als er al een gebruiker bestaat op de Tableau Cloud\-site en het importbestand een andere siterol voor deze gebruiker definieert, krijgen deze de nieuwe siterol zoals gedefinieerd in het csv-bestand, zelfs als deze beperkender is dan hun huidige siterol. Dit geldt ook voor bestaande sitebeheerders.