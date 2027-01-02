---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d3a93af82d0ba4f4add7358dff3f23b9b4febb3d94b2b29106cdad91344e9f4
title: Externe Directory-groepen op een site synchroniseren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/groups_create_adsync.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/groups_create_adsync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98c37af720d489ad647ac4ef2defdd058db7454cd59dab809ca3f2765d90b71d
description: Synchronize external directory groups in a Tableau Server site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Externe Directory-groepen op een site synchroniseren

U kunt op elk gewenst moment een externe directorygroep (zoals Active Directory) synchroniseren met Tableau Server om ervoor te zorgen dat nieuwe gebruikers in de externe directory ook worden toegevoegd aan Tableau Server. U kunt individuele groepen of meerdere groepen tegelijk synchroniseren.

**Opmerking:** in de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen.

1. Klik op een site op Groepen.
    
    Selecteer een of meer groepen op de pagina Groepen.
2. Klik Acties > Synchroniseren.
    
    ![Actiemenu met de optie om groepen te synchroniseren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/synchronize.png)

## De minimale siterol instellen voor gebruikers in een externe directory-groep

Op de pagina Groepen - Details kunnen beheerders de minimale siterol instellen die groepsgebruikers moeten toepassen tijdens synchronisaties.

Met deze instelling wordt geen synchronisatie uitgevoerd. Hiermee wordt de minimale siterol ingesteld die op de groep wordt toegepast telkens wanneer er een synchronisatie wordt uitgevoerd. Wanneer u externe directorygroepen synchroniseert, worden nieuwe gebruikers met de minimale siterol aan de site toegevoegd. Als een gebruiker al bestaat, wordt de minimale siterol toegepast als deze de gebruiker meer toegang tot een site geeft. Als u geen minimale siterol instelt, worden nieuwe gebruikers standaard als Zonder licentie toegevoegd.

**Opmerking:** de siterol van een gebruiker kan wel worden gepromoveerd maar nooit worden gedegradeerd op basis van de minimale siterolinstelling. Als een gebruiker al de mogelijkheid heeft om te publiceren, blijft die mogelijkheid altijd behouden. Voor meer informatie over de minimale siterol, verwijzen wij u naar [Siterollen en importeren uit of synchroniseren met Active Directory](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm#MinSiteRoleImport).

1. Klik op een site op Groepen.
2. Selecteer een groep op de pagina Groepen en selecteer vervolgens Acties > Minimale siterol.
3. Selecteer de minimale siterol en klik vervolgens op **Siterol wijzigen**.
    
    ![Een vervolgkeuzemenu met opties om een siterol voor een groep te wijzigen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/qs_adsync_1.png)

## Wat gebeurt er als gebruikers uit de externe brondirectory worden verwijderd? 

Gebruikers kunnen niet automatisch via een externe directorysynchronisatiebewerking uit Tableau Server worden verwijderd. Gebruikers die zijn uitgeschakeld, verwijderd of uit groepen in de externe directory zijn verwijderd, blijven in Tableau Server staan, zodat beheerders de inhoud van de gebruiker kunnen controleren en opnieuw kunnen toewijzen voordat zij het account van de gebruiker volledig verwijderen. Voor meer informatie verwijzen wij u naar [Synchronisatiegedrag bij het verwijderen van gebruikers uit Active Directory](https://help.tableau.com/current/server-linux/nl-nl/users_manage_ad.htm#Sync).

## Wat gebeurt er als een gebruikersnaam in de externe bronmap is gewijzigd?

Standaard synchroniseert Tableau Server geen wijzigingen in de weergavenaam of het e-mailadres van de gebruiker na de eerste synchronisatie wanneer het bijbehorende account in Tableau Server wordt gemaakt. Als bijvoorbeeld de gebruikersnaam jsmith wordt gebruikt voor de weergavenaam John Smith, wordt het wijzigen van de weergavenaam in de externe directory naar Joe Smith niet gesynchroniseerd met de overeenkomstige jsmith-gebruiker in Tableau Server. Als het e-mailadres van de gebruiker in de externe directory is veranderd, synchroniseert Tableau Server de wijzigingen niet.

U kunt Tableau Server configureren om de naam- en e-maileigenschappen bij te werken wanneer deze in de externe bronmap worden gewijzigd door `vizportal.adsync.update_system_user` in te stellen op `true`.

U wijzigt dit gedrag door de volgende tsm-opdrachten uit te voeren:

tsm configuration set -k vizportal.adsync.update\_system\_user -v true

tsm pending-changes apply

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

## Wat gebeurt er als een externe directorygroep uit Tableau Server wordt verwijderd?

Veel Tableau-beheerders gebruiken externe directorygroepen om gebruikers te importeren en te maken. Nadat de gebruikers in Tableau Server zijn geïmporteerd, verwijderen beheerders de groep in Tableau Server. Wanneer u een groep verwijdert, worden de gebruikers daarin niet verwijderd.