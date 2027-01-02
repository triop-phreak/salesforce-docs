---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b1020adf74763177c9ba97cadf7e01ab1c46aa9a318780b40901c9495147168
title: Een projectafbeelding toevoegen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/custom_projectimage.md
canonical_url: https://help.tableau.com/current/online/nl-nl/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3b473544c953e2821bbc5350b2c67541a44616a38076f1b125c099bb6eb709e
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een projectafbeelding toevoegen

Om projecten waar u leiding aan geeft op Tableau Cloud te onderscheiden (en uw gebruikers te helpen ze te vinden), kunt u een afbeelding toevoegen die in de miniatuur wordt weergegeven. Uw afbeelding moet aan de volgende eisen voldoen:

- De afbeelding moet toegankelijk zijn via het HTTPS-protocol. Een gedeelde netwerkdirectory en gerelateerde protocollen (UNC, SMB, AFP, NFS, enz.) worden niet ondersteund. Het HTTP-protocol voor projectafbeeldingen wordt niet ondersteund door Google Chrome.
- Alle gebruikers die toegang hebben tot het project moeten ten minste de machtiging "Alleen-lezen" voor de doelafbeelding hebben.
- De afbeelding moet een gebruikelijke bestandsindeling hebben: .jpg, .png of .gif.

![Aangepaste verkenningspagina met projecten gesorteerd in IT, Ontwikkeling, Klantoplossingen en Statistieken.](/tableau/current/nl-nl/online/nl-nl/Img/custom_projectimage.png)

## Een projectafbeelding instellen

1. Meld u aan bij een site op Tableau Cloud. In de lijst van Projecten op hoogste niveau waartoe u toegang hebt, selecteert u of gaat u naar het project dat u wilt bijwerken. In dit voorbeeld voegen we een afbeelding toe aan de projectmap Statistieken.
    
    Als u niet zeker weet waar u een onderliggend project kunt vinden, gebruik dan de vervolgkeuzelijst Verkennen en selecteer Alle projecten.
2. Klik op het pictogram Details (i) om het dialoogvenster Projectdetails te openen en klik vervolgens op Bewerking.
    
    ![De pagina Projectdetails met de eigenaar, de aanmaakdatum en opties om het project te bewerken, de eigenaar te wijzigen en te verwijderen.](/tableau/current/nl-nl/online/nl-nl/Img/custom_projectimage_2.png)
3. In het veld Over kunt u eventueel een beschrijving voor uw project invoeren, zoals "Statistieken wereldwijd en VS". Voeg aan het einde van de projectbeschrijving de URL van uw afbeelding toe met de volgende syntaxis:
    
    `!http://www.example.com/image.png!`
    
    ![De pagina Projectdetails met wereldwijde en Amerikaanse statistieken, met opties voor projectdetails en bewerking.](/tableau/current/nl-nl/online/nl-nl/Img/custom_projectimage_3.png)
    
    Selecteer Opmaaktips weergeven om te zien hoe u de tekst van de beschrijving kunt opmaken.
    
    **Opmerking:** Afbeeldingen die in projectbeschrijvingen zijn ingesloten kunnen niet worden gepositioneerd en de grootte ervan kan niet worden aangepast. Het aanbevolen formaat (300 x 184 pixels). Afbeeldingen met een ander formaat dan 300 x 184 pixels kunnen worden uitgerekt, verkleind of bijgesneden zodat ze qua breedte in de miniatuur passen. Bovendien moeten ze aan het einde van de projectbeschrijving worden toegevoegd en tussen **!** (uitroeptekens) worden gezet, anders worden ze niet als miniatuur weergegeven.
4. Klik op Opslaan.
    
    ![Aangepaste verkenningspagina met projecten gesorteerd in IT, Ontwikkeling, Klantoplossingen en Statistieken.](/tableau/current/nl-nl/online/nl-nl/Img/custom_projectimage_4.png)