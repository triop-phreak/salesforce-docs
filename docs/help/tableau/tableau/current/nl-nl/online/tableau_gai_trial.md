---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a012cdd4f8c5e4635ded848dc0481239ecb347f94293c70a666e68b6bc889ad
title: Tableau Agent in Pulse uitproberen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/nl-nl/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5911fa2fa3f0672019b7b1699faa4c575b658e07f0400ddcbdc191c13aaf2a17
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Agent in Pulse uitproberen

**Opmerking:** de naam 'Verbeterde vraag-en-antwoordfunctie (Verkennen)' is gewijzigd in Tableau Agent in Pulse.De functionaliteit blijft hetzelfde.Alleen de naam is veranderd.U zult de naamswijziging zien in aankomende releases.

'AI uitproberen' is een proefversie van 60 dagen van geselecteerde Tableau Agent-functies voor bestaande Tableau Cloud-sites.Tableau Agent in Pulse is inbegrepen in deze proefversie.Met Tableau Agent in Pulse kunnen uw gebruikers op een conversationele manier groepen statistieken verkennen en inzichten krijgen.Met deze proefversie kunnen uw gebruikers een onbeperkt aantal vragen stellen.Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) voor meer informatie over Tableau Agent in Pulse.

Buiten de proefversie is voor Tableau Agent in Pulse een Tableau+-licentie-editie vereist.Nadat de proefversie is verlopen, neemt u contact op met uw verkoopvertegenwoordiger om een Tableau+-licentie-editie aan te schaffen en uw gebruikers toegang te blijven geven.

AI uitproberen is de enige manier om Tableau Agent in Pulse te testen op een bestaande Tableau-site.Met AI uitproberen krijgt u geen toegang tot andere AI in Tableau-functies, zoals Tableau Agent in webauthoring of Tableau Agent in Dashboards.De enige manier om die AI in Tableau-functies te testen, is met een proefversie van een nieuwe Tableau Cloud-site.Er is geen manier om deze functies op een bestaande Tableau-site te testen.Zie [AI in Tableau inschakelen met een Tableau Cloud-proefversie voor een nieuwe site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#GenAI_trial) voor meer informatie.

De twee extra functies van AI in Tableau voor Tableau Pulse zijn samenvattingen van inzichten en semantische overeenkomsten bij het stellen van vragen.Deze functies zijn beschikbaar zonder Tableau+-licentie-editie, dus u hebt AI uitproberen niet nodig om ze in te schakelen.

## Hoe AI in Tableau uw data beschermt

Tableau Agent in Pulse is gebouwd op de Salesforce Einstein Vertrouwenslaag, die uw data veilig houdt.Daarnaast maakt Tableau Agent in Pulse gebruik van Azure OpenAI om dataresidentie en geoscaling te garanderen.De Einstein Vertrouwenslaag detecteert gevoelige data, zoals persoonsgegevens (PII), en maskeert deze PII automatisch voordat prompts naar het LLM (Large Language Model) worden verzonden.Uw data worden niet door de LLM-provider bewaard of gebruikt om de LLM te trainen.Zie [AI in Tableau en datagebruik](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_data.htm), [AI in Tableau en vertrouwen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm) en [AI in Tableau en de Einstein Vertrouwenslaag](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm) voor meer informatie over hoe AI in Tableau uw data beveiligt.

De Einstein Vertrouwenslaag verzamelt prompt- en responsdata en feedbackdata.Deze informatie wordt veilig opgeslagen in Salesforce Data 360 voor auditdoeleinden, maar wordt niet gedeeld met de LLM-provider.Zie [Generatieve AI-audit en feedbackdata](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5) voor meer informatie over de data die de Einstein Vertrouwenslaag verzamelt.

## Uw proefversie van Tableau Agent in Pulse starten

Voordat u de proefversie start, moet u ervoor zorgen dat Tableau Pulse al op uw site is ingesteld.Zie [Uw site instellen voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm) voor informatie over het inschakelen van Tableau Pulse.

U kunt de proefversie niet pauzeren nadat u deze hebt gestart.De proefversie blijf actief, ook als u Tableau Agent in Pulse uitschakelt of Tableau Pulse in zijn geheel uitschakelt.

1. Selecteer Instellingen in het navigatiedeelvenster van Tableau Cloud.
2. Selecteer onder AI in Tableau > AI uitproberen de optie Gratis proefversie starten.Als u de proefversie start, wordt Tableau Agent in Pulse en Tableau Agent in Tableau Prep voor uw site ingeschakeld.Zie [Aan de slag met Tableau Agent](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm#launch-tableau-agent) voor meer informatie over Tableau Agent in Tableau Prep.
3. Selecteer Opslaan bovenaan de instellingenpagina.

Er is geen verdere configuratie nodig voor de proefversie.AI in Tableau wordt aangestuurd door generatieve Einstein AI in Salesforce, maar u hoeft uw Tableau-site tijdens de proefperiode niet te verbinden met Salesforce.De proefversie maakt automatisch verbinding met een gedeelde Salesforce-organisatie. Dit is hetzelfde als de manier waarop samenvattingen van inzichten in Tableau Pulse worden aangestuurd

### Volgende stappen nadat de proefversie is verlopen

Nadat de proefversie is verlopen, hebben gebruikers geen toegang meer tot Tableau Agent in Pulse.Als gebruikers interactief gebruikmaken van oude e-mailsamenvattingen die links bevatten naar Tableau Agent in Pulse, wordt Tableau Agent in Pulse niet meer gestart met deze links.Als tijdens het gebruik van de proefversie een vraag wordt beantwoord met Tableau Agent in Pulse, worden er automatisch statistieken aangemaakt en wordt voorgesteld dat gebruikers die statistieken volgen.Gebruikers behouden toegang tot alle statistieken die tijdens de proefperiode worden aangemaakt.

U kunt een Tableau+-licentie-editie aanschaffen om uw gebruikers toegang te blijven geven tot Tableau Agent in Pulse.Als u een Tableau+-licentie-editie aanschaft, krijgt u de beschikking over een speciale Salesforce-organisatie om Tableau Agent in Pulse aan te sturen.Op dat moment verbindt u uw Tableau-site met uw speciale Salesforce-organisatie.Zie [Tableau Cloud-sites configureren voor AI](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab) voor informatie over het instellen van uw Salesforce-organisatie en het verbinden hiervan met Tableau nadat de proefversie is verlopen.

## De proefversie beperken tot specifieke gebruikersgroepen (optioneel)

Tableau Agent in Pulse is standaard beschikbaar voor alle gebruikers op uw site.Als u wilt dat slechts een deel van uw gebruikers Tableau Agent in Pulse kan testen, beperkt u de toegang tot specifieke gebruikersgroepen.

1. Selecteer Instellingen in het navigatiedeelvenster van Tableau Cloud.
2. Onder AI in Tableau > AI-instellingen per functie selecteert u het menu Acties (...) voor Tableau Agent in Pulse: ontdek diepere inzichten met conversationele analyse.
3. Selecteer Gebruikerstoegang.
4. Selecteer de gebruikersgroepen waarvoor u de toegang wilt beperken en selecteer vervolgens Toepassen.
5. Selecteer Opslaan bovenaan de instellingenpagina.

## Uw gebruikers onboarden

Om uw gebruikers optimaal te laten profiteren van Tableau Agent in Pulse, moet u ervoor zorgen dat ze statistieken volgen die ze kunnen verkennen, en hen helpen begrijpen welke soorten vragen ze kunnen stellen.

- Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor informatie over het maken van statistiekdefinities en statistieken.
- Zie [Volgers beheren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#Manage) voor informatie over het toevoegen van volgers aan statistieken.
- Zie [Groepen statistieken verkennen met Tableau Agent in Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#Explore) voor informatie over het verkrijgen van toegang tot Tableau Agent in Pulse.
- Zie [Voorbeeldvragen voor Tableau Agent in Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#example-questions) voor informatie over het soort vragen dat Tableau Agent in Pulse kan beantwoorden.