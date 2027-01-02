---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8719576954635c3d7340e90cf387022d27b7188108267e5c091b0f5aa95ac7fa
title: Databronnen vervangen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6a1ed183ea5d9ce5e68687bb157c12244c729a4235b3adb1d1de41c1d7585e3
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronnen vervangen

**Opmerking:** het vervangen van een databron wordt niet ondersteund door Tableau Cloud of Tableau Server en moet worden uitgevoerd in Tableau Desktop.

Gebruikers kunnen een werkmap of werkblad bijwerken met een andere databron. Als u een databron vervangt, worden de databronnen niet samengevoegd of bewerkt. Het zorgt ervoor dat velden die in het werkblad worden gebruikt, worden toegewezen aan overeenkomstige velden in de nieuwe databron. Alle velden die de gebruiker maakt in de _oorspronkelijke_ databron worden naar de nieuwe databron gekopieerd. Velden die niet in de oorspronkelijke databron worden opgenomen, moeten handmatig naar de _nieuwe_ databron worden gekopieerd en hierin worden geplakt voordat u de oude vervangt. Wanneer u een databron vervangt, worden de mapstructuren niet gekopieerd.

De twee databronnen hoeven niet identiek te zijn. Eventuele verschillen tussen de databronnen hebben invloed op de werkbladen in de werkmap en de velden in de weergave. Alle velden, groepen, sets en berekende velden die niet voorkomen in de nieuwe databron (of een andere naam hebben) worden verwijderd uit het deelvenster Data. Zie [Databronnen bewerken](https://help.tableau.com/v0.0/pro/desktop/nl-nl/howto_connect.htm) voor meer informatie over het vervangen van veldreferenties om problemen met ongeldige velden op te lossen.

### Een databron vervangen

Voer de volgende stappen uit om een databron te vervangen.

1. Open een werkmap die verbinding maakt met de _oorspronkelijke_ databron.
2. Selecteer Data > Nieuwe databron en maak vervolgens verbinding met de _nieuwe_ databron.
3. Sleep op de pagina Databron een tabel naar het canvas om de databron in te stellen (als dit niet automatisch voor u wordt gedaan).
4. Ga naar het tabblad van het werkblad en selecteer Data > Databron vervangen.
    
    **Opmerking:** u moet ten minste één veld in de weergave hebben zodat de optie Databron vervangen beschikbaar wordt.
    
    ![Een vervolgkeuzemenu met opties voor het beheren van databronnen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/connect_basic_replace1.png)
5. Selecteer in het dialoogvenster Databron vervangen de databron Huidig en de databron Vervanging.
6. Schakel onder het veld **Huidig** het selectievakje in om alleen het huidige werkblad te vervangen.
7. Wanneer u klaar bent, selecteert u OK.

Alle werkbladen, dashboards en verhalen die gebruikmaken van de _oorspronkelijke_ databron worden bijgewerkt naar de _nieuwe_ databron. U kunt op de werkbalk op Ongedaan maken klikken om de wijziging ongedaan te maken en terug te keren naar de oorspronkelijke databron.

**Opmerking:** u kunt een databron alleen vervangen door een andere databron als beide databronnen relationele databronnen zijn, of als beide databronnen kubusdatabronnen (multidimensionale) zijn. In Tableau worden kubusdatabronnen alleen ondersteund voor Windows.

### De databron vervangen voor één werkblad

Als u de databron voor één werkblad wilt vervangen, selecteert u het selectievakje Alleen huidige werkblad vervangen.

![](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/replace_datasource.png "Dialoogvenster Databron vervangen met aangevinkt selectievakje om alleen het huidige werkblad te vervangen")

## Gepubliceerde databronnen

Wanneer gebruikers een databron uit een werkmap publiceren, maakt de huidige werkmap in Tableau Desktop automatisch verbinding met de gepubliceerde databron en wordt de lokale databron gesloten. Zie [Een databron publiceren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/publish_datasources.htm) voor meer informatie over het publiceren van een databron.