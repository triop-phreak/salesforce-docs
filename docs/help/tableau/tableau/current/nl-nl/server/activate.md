---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9bbe4a0da24420d331d30b2079b8bb6e2b50bb29168bef5eab988c0ba5aec2f
title: Tableau Server activeren en registreren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/activate.md
canonical_url: https://help.tableau.com/current/server/nl-nl/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9258ed0c31e37d8e1137a21dc91cae9c0a01e51b3dccad1e1f625fad4e39bdbf
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server activeren en registreren

Voordat u Tableau Server kunt gebruiken, moet u het activeren en registreren.

Tableau Server vereist ten minste één productcode die zowel de server activeert als het aantal licentieniveaus opgeeft dat u aan gebruikers kunt toewijzen. U hebt toegang tot uw productcodes via het [klantenportaal](https://customer.tableau.com/).

Zie [Tableau Server offline activeren](https://help.tableau.com/current/server/nl-nl/activate_off.htm) als u Tableau Server moet activeren op een computer die offline is. Zie [Capaciteit toevoegen aan Tableau Server](https://help.tableau.com/current/server/nl-nl/capacity_add.htm) als u extra productcodes moet activeren om capaciteit aan een bestaande Tableau Server\-installatie toe te voegen.

## Vereiste

Voordat u doorgaat met de procedures in dit onderwerp, moet u aan de volgende vereisten voldoen zoals beschreven in [Tableau Server installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_config_top.htm):

- [TSM installeren](https://help.tableau.com/current/server/nl-nl/setup.htm)
- TSM gebruikt poort 8850. Als u een lokale firewall uitvoert, opent u poort 8850.
- [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm)

1. Als de computer waarop u Tableau Server installeert, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volgt u de procedure in het onderwerp [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm) voordat u verdergaat.
2. [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm).
    
    Het account dat u gebruikt, moet beheerdersrechten hebben op de computer waarop TSM is geïnstalleerd.
3. Voer op de pagina **Activeren** uw productcode in of plak deze en klik op **Productcode activeren**.
    
    **Opmerking:** in versies vóór 2023.3.0 wordt een optie weergegeven om een proeflicentie te activeren. Deze optie is buiten gebruik gesteld (verwijderd) vanaf versie 2023.3.0. Neem contact op met uw accountvertegenwoordiger voor meer informatie over mogelijkheden om Tableau Server uit te proberen.
    
    Nadat uw productcode is geactiveerd, verschijnt deze onder **Geactiveerde productcodes**.
    
    ![Een activeringsscherm voor Tableau Server, met een veld voor het invoeren van de 20-cijferige licentiecode voor het product.](/tableau/current/nl-nl/server/nl-nl/Img/install_01_activate.png)
4. Als u een andere productcode wilt activeren, typt u over de code die u zojuist hebt ingevoerd om de nieuwe productcode toe te voegen en klikt u vervolgens op Productcode activeren. Nadat uw productcode is geactiveerd, verschijnt deze onder Geactiveerde productcodes. Ga op deze manier door met het toevoegen van productcode totdat u klaar bent.
5. Wanneer u klaar bent met het activeren van de productcodes, klikt u op Volgende.
    
    **Opmerking:** als de productcodes die u hebt geactiveerd, niet de benodigde capaciteit hebben, bijvoorbeeld niet genoeg cores of alleen een productcode voor de rol Viewer, geeft Tableau Services Manager het dialoogvenster Onvoldoende licenties toegepast weer. Klik op Nog een productcode activeren om nog een productcode toe te voegen en de capaciteit van de Tableau Server-installatie te vergroten.
    
    ![Een melding dat de activering van productcodes voor Tableau Server-implementatie onvoldoende is.](/tableau/current/nl-nl/server/nl-nl/Img/install_01_insufficient_product_keys.png)
6. Voer op de pagina Registreren uw informatie in de velden in en klik op Registreren.
    
    ![Registratiestap van de activeringswizard voor Tableau Server, met verplichte velden voor het invullen van contactgegevens, bedrijfsgegevens en regionale gegevens.](/tableau/current/nl-nl/server/nl-nl/Img/install_02_register.png)

### Configureren voor forward-proxy

Als de computer waarop u Tableau Server installeert, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volgt u de procedure in het onderwerp [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm) voordat u verdergaat.

### Tableau Server activeren

Als u Tableau Server wilt activeren voor productiegebruik, hebt u een productcode nodig.

Als u een productcode wilt activeren, voert u de volgende opdracht uit:

```
tsm licenses activate -k <product key>
```

:

Als u een proefperiode van twee weken wilt activeren, voert u de volgende opdracht uit:

```
tsm licenses activate -t
```

:

Als u Tableau niet kunt activeren, bijvoorbeeld als u een foutmelding als deze krijgt:

License Server not available

:

zie [Tableau Server offline activeren](https://help.tableau.com/current/server/nl-nl/activate_off.htm).

**Wat moet ik doen als ik de foutmelding Toegang geweigerd krijg wanneer ik probeer TSM-opdrachten uit te voeren?**

Controleer of het account dat u gebruikt, lid is van de groep Lokale beheerders op de Windows-computer waarop u Tableau Server installeert.

### Tableau Server registreren

Na activering moet u Tableau Server registreren. Hiervoor maakt u een registratiebestand en geeft u dit als optie door met de opdracht `tsm register`.

1. Genereer een bewerkbare sjabloon door de volgende opdracht uit te voeren:
    
    `tsm register --template > /path/to/<registration_file>.json`:
2. Bewerk het sjabloonbestand om een voltooid registratiebestand te maken.
    
    Hier is een voorbeeld van een registratiebestand in de vereiste opmaak:
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **Opmerkingen:**
    
    - Het veld `opt_in` geeft aan hoe u het liefst marketingcommunicatie van Tableau wilt ontvangen. De standaardwaarde is `false` voor veel landen. Landspecifieke wetten kunnen van invloed zijn op de standaardinstelling voor dit veld. Zie de pagina [Privacy Information](https://www.salesforce.com/ap/company/privacy/) op de Salesforce-website voor meer informatie.
    - Het veld `eula` bevestigt dat u de gebruikersovereenkomst voor de eindgebruiker (EULA) accepteert. De standaardwaarde is `accept`. U moet de EULA accepteren om Tableau Server te kunnen gebruiken. Als u niet akkoord gaat, kunt u Tableau Server niet uitvoeren.
3. Nadat u de wijzigingen in het bestand hebt opgeslagen, geeft u dit door met de optie `--file` om Tableau Server te registreren:
    
    `tsm register --file /path/to/<registration_file>.json`:
    
    Bijvoorbeeld:
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`:

Als u een productcode hebt voor Databeheer of Advanced Management, moet u deze code activeren om de extra functionaliteit te kunnen gebruiken. Productcodes voor deze licenties moeten pas worden geactiveerd nadat ten minste één capaciteitsproductcode op de server is geactiveerd.

- Zie [Licentie voor Databeheer](https://help.tableau.com/current/server/nl-nl/dm_license.htm) voor licentiegegevens over Tableau Databeheer.
- Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server/nl-nl/itm_intro.htm) voor licentiegegevens over Tableau Advanced Management.

## Volgende stap

- [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server/nl-nl/config_general.htm)

## Andere artikelen in deze sectie