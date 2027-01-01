---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: ce54bdb94fc9c1c8f94c6d2597ea3fa036534592a943af2c3ad68d44f3f0f409
title: Übernahme der Endbenutzeridentität in Agenten
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/fundamentals/guides/end-user-identity-propagation.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/end-user-identity-propagation.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 363df49db6ed533fe647c686990bc71ee8f04d86ef5ddb59f5ef0130c757b783
products:
  - Fundamentals
  - Architect Site Content Repo
updated_at: 2026-04-01T00:00:00Z
---
# Identität des vertrauenswürdigen Agenten für das Agentenunternehmen

Da Unternehmen das Agentenparadigma akzeptieren, stellt sich eine neue Sicherheitsherausforderung: **Wie durchläuft die Endbenutzeridentität ein Netzwerk autonomer AI-Agenten?** In traditionellen API-Architekturen authentifiziert sich ein Benutzer einmal und die Anwendung ruft Backend-Services im Namen des Benutzers auf. Die Identitätskette ist kurz, gut verstanden und wird in der Regel in einer einzelnen Trust Domäne verwaltet. Agentenarchitekturen weisen jedoch wesentlich längere Ketten auf, in denen eine einzelne Anforderung über verschiedene Agenten-, Service- und MCP-Server verteilt ist, wobei jeder potenziell Servicegrenzen, Trust Domänen und sogar Organisationsgrenzen überschreitet. Ohne eine bewusste Strategie zur Identitätsübermittlung stehen Unternehmen vor der Wahl zwischen Sicherheit und Funktionalität – ein Dilemma, mit dem kein Architekt konfrontiert werden sollte.

MuleSoft behebt die Komplexität der Identitätsübertragung mit der Funktion "[**Identität vertrauenswürdiger Agenten**](https://www.mulesoft.com/ai/trusted-agent-identity/announcement)". Diese Lösung nutzt eine richtlinienbasierte, Gateway-verwaltete Strategie, um sicherzustellen, dass die Identität der Endbenutzer über verschiedene Interaktionstypen hinweg erhalten bleibt – einschließlich A2A-Protokollen (Agent-zu-Agent), MCP-Toolaufrufen und REST-API-Anforderungen.Durch die Zentralisierung der Identitätsverwaltung auf Flex Gateway-Ebene über [ausgehende Authentifizierungsrichtlinien](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory) können Unternehmen ihr gesamtes Agentennetzwerk schützen, ohne Backend-Services oder -Agenten zu ändern.

In diesem Dokument wird die Identitätsübernahme anhand einer progressiven Reihe von Szenarien beschrieben, die jeweils zusätzliche Komplexität mit sich bringen. Zusammen veranschaulichen diese Szenarien, warum [Identität vertrauenswürdiger Agenten](https://www.mulesoft.com/ai/trusted-agent-identity/announcement) eine grundlegende Voraussetzung für die Bereitstellung von Agenten im Unternehmensmaßstab ist.

## Die Identitätsherausforderung in Agentenarchitekturen

In einer herkömmlichen Anwendung ist der Identitäts-Flow (OAuth JWT-Flow) einfach: Der Benutzer meldet sich an, erhält ein Token und die Anwendung verwendet das Token für den Zugriff auf Backend-Ressourcen. Das Token ist in die Identität des Benutzers eingebettet, einschließlich dessen, wer er ist und wozu er autorisiert ist, und wird bei jeder Anforderung weitergeleitet. Die Anrufkette ist kurz, in der Regel ein oder zwei Hops, und die Identitätsübertragung ist gelöst.

Agentenarchitekturen verfügen jedoch über wesentlich längere Anrufketten, in denen eine einzelne Benutzeranforderung über verschiedene Agenten, Backend-Services und MCP-Server (Model Context Protocol) verteilt werden kann.Jedes Anforderungsziel stellt einen separaten Hop dar. Während diese Herausforderungen wie die Multi-Hop-Identitätsübernahme, gemischte Autorisierungsmodelle oder Cross-Domain Trust Grenzen bei jedem verteilten API-Setup üblich sind, unterscheidet _sich_ die Art und Weise, wie das aktuelle Ökosystem standardmäßig reagiert. Heute basiert das dominante Muster für die Kommunikation zwischen Agenten und Agenten auf **Client-Anmeldeinformationen**, **API-Schlüsseln** oder **gemeinsamen Geheimnissen**. Das bedeutet:

- **Die Benutzeridentität geht standardmäßig verloren.** Wenn ein Agent einen MCP-Server oder eine nachgelagerte API mit Client-Anmeldeinformationen aufruft, enthält die Anforderung die Serviceidentität des Agenten und nicht die des Endbenutzers. Der nachgelagerte Service kann nicht herausfinden, _welcher Benutzer_ die Aktion initiiert hat, was Autorisierungs- und Überwachungsprotokolle pro Benutzer unmöglich macht.
- **Gemischte Autorisierungsanforderungen werden ignoriert.** Nicht jeder nachgelagerte Service erfordert Benutzerkontext.Während einige benutzerspezifische Informationen wie Transaktionen oder Portfolios verwalten, stellen andere Daten auf öffentlicher Ebene oder auf Systemebene wie Referenzmaterial oder Markttrends bereit.Da der aktuelle Standard ausschließlich auf Client-Anmeldeinformationen basiert, gibt es keine Möglichkeit, zwischen diesen Anforderungen zu unterscheiden oder die Benutzeridentität nur bei Bedarf selektiv zu verbreiten.
- **Domänenübergreifende Trust Grenzen sind nicht adressiert.** Agenten in B2B- und regulierten Szenarien müssen möglicherweise mit Systemen interagieren, die von vollständig separaten Identitätsanbietern (IdPs) verwaltet werden. Beispielsweise kann ein externes Banksystem kein Single Sign-On-Token (SSO) eines Unternehmens interpretieren, muss jedoch weiterhin die Einwilligung und den Intent des Benutzers erhalten. Der Flow für Client-Anmeldeinformationen weist dafür keinen Mechanismus auf.

Das Ergebnis ist eine Lücke zwischen der Unternehmensanforderung für benutzerattributbaren Zugriff mit den geringsten Berechtigungen und der Abhängigkeit des aktuellen Ökosystems von der Service Level Authentifizierung ohne Benutzerkontext. Um diese Lücke zu schließen, ist ein bewusster, mehrschichtiger Ansatz zur Identitätsübermittlung erforderlich. Zur Veranschaulichung dieser Konzepte verwenden die folgenden Szenarien **Finport**, eine fiktive Fintech-Anwendung, um praktische Beispiele für diese Architekturmuster bereitzustellen.

## Lernen Sie Finport kennen – eine Fintech-Portfolioanwendung

Finport ist eine fiktive Webanwendung für die Verwaltung des Fintech-Portfolios, die von einer Agentenarchitektur unterstützt wird. Ein Agentenmakler (mit [MuleSoft Agent Broker](https://www.mulesoft.com/ai/agent-broker) erstellt) koordiniert mehrere nachgelagerte Agenten und MCP-Server, um Benutzeranforderungen zu erfüllen.

Finport stellt drei Kernfunktionen mit jeweils unterschiedlichen Identitätsanforderungen zur Verfügung:

1. **"Zeige mir mein Portfolio.":** Der Benutzer fragt nach seinem persönlichen Besitz und seinem Transaktionsverlauf. Da diese Daten benutzerspezifisch sind, müssen der nachgelagerte Portfolio Serviceagent und der Portfolio-MCP-Server wissen, _welche_ Benutzerdaten zurückgegeben werden sollen, und überprüfen, ob der Benutzer für den Zugriff darauf autorisiert ist. Die Benutzeridentität muss durch jeden Hop übernommen werden.
2. **"Was sind die aktuellen Markttrends?"**: Der Benutzer fordert öffentliche Marktdaten und Vermögenswertpreise an. Da die Daten öffentlich sind und nicht nach Benutzer variieren, benötigen oder erwarten der nachgelagerte Market Data Agent und der Asset Market MCP Server kein benutzerdefiniertes Token. Die eigenen Serviceanmeldeinformationen des Maklers sind ausreichend.
3. **"Überweisen Sie 5.000 EUR auf mein externes Sparkonto."**: Der Benutzer initiiert eine Geldüberweisung an eine Bank, die einen anderen Identitätsanbieter verwendet (z. B. Auth0 anstelle von Okta). Das Finport-Token des Benutzers ist für das System der Bank bedeutungslos. Der Benutzer muss sich direkt bei der Bank authentifizieren (inline in der Unterhaltung), bevor die Übertragung fortgesetzt werden kann.

Jede dieser Funktionen wird einem anderen Identitätsübertragungsmuster zugeordnet. Die folgenden Szenarien werden schrittweise anhand einer Standardbasis (ohne Agenten) durch jedes unterschiedliche Muster erstellt und veranschaulichen, wie ausgehende Richtlinien in Flex Gateway jede Anforderung erfüllen, ohne die Agenten oder Backend-Services zu ändern.

## Ausgangspunkt: Benutzerauthentifizierung

Bevor Sie Agenten einführen, müssen Sie unbedingt die Grundlage festlegen: ein Benutzer, der sich bei einer Client-Anwendung authentifiziert und auf einen Backend-Service zugreift.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/user-identity-propogation/auth-context-propagation-0.png"/>

**Der Flow**:

1. Der Benutzer öffnet "Finport" und wird zur Anmeldeseite des Identitätsanbieters (z. B. "Okta") umgeleitet.
2. Der Benutzer authentifiziert sich (Benutzername, Kennwort, SSO, Multi-Faktor-Authentifizierung (MFA) und alle anderen Anforderungen).
3. Der IdP stellt der Finport-Anwendung ein signiertes JWT-Zugriffstoken aus.
4. Finport verfügt nun über ein Benutzertoken, das die Identität des Benutzers darstellt: wer sie sind, welche Umfänge ihnen gewährt wurden und wann das Token abläuft. Sie kann sie jedem nachgelagerten Service im Namen dieses Benutzers präsentieren.

**Was dadurch festgelegt wird**: Dieser Prozess folgt dem OAuth 2.0-Standardarchitekturmuster. Das anfängliche Benutzertoken, das durch einen vertrauenswürdigen Identitätsanbieter validiert wird, dient als wesentliche Grundlage für alle nachfolgenden Vorgänge. Jedes nachfolgende Szenario basiert auf diesem Token.

**Die Frage**: Nach der Authentifizierung initiiert der Benutzer Aktionen wie Mittelübertragungen, Marktanalysen oder Portfolioüberprüfungen. Diese Anforderungen werden über einen Agentenbroker verarbeitet und können mehrere nachgelagerte Agenten oder MCP-Server umfassen. _Dies wirft kritische Fragen auf: Wie wird die Identität des Benutzers in diesen verteilten Anforderungen beibehalten? Was geschieht, wenn ein nachgelagerter Service einen völlig anderen Identitätsanbieter verwendet?_

## Szenario 1: Übertragen der Benutzeridentität über Agenten

Der Benutzer bittet den Finport-Agenten um _"Zeige mir mein Portfolio"._ Diese Interaktion löst eine Backend-Kette aus, die mit dem **Finport-Agentenbroker** beginnt und mit [MuleSoft Agent Broker](https://www.mulesoft.com/ai/agent-broker) erstellt wurde. Der Makler übergibt die Aufgabe an einen **Portfolio Serviceagenten**, der wiederum einen **Portfolio MCP Server** abfragt. Das Token für die Erstauthentifizierung des Benutzers muss nun mehrere Hops durchlaufen, um auf die angeforderten Portfoliodatensätze zuzugreifen.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/user-identity-propogation/auth-context-propagation-1.png"/>

### Probleme

Die Weitergabe des ursprünglichen Tokens verstößt gegen das Prinzip der geringsten Berechtigung, während die Verwendung eines Serviceaccounts die Identität des Benutzers verliert.

Der Finportagent erhält das Token des Benutzers, kann dieses Token jedoch nicht einfach an den Portfolio Serviceagenten weiterleiten, da es gegen das Prinzip der geringsten Berechtigung verstoßen und die Anforderung für den nachgelagerten Service nicht ordnungsgemäß eingrenzen würde. Umgekehrt führt die Verwendung eines Serviceaccounts zu einem Totalverlust **der Benutzeridentität**. Der Portfolio Serviceagent und der Portfolio-MCP-Server hätten keine Möglichkeit, zu erfahren, _welcher_ Benutzer das Portfolio zurückgeben soll, und der Überprüfungsprotokoll würde jede Aktion der Serviceidentität des Maklers und nicht dem Endbenutzer zuordnen.

### Lösung

Flex Gateway löst diese Komplexitäten der Identitätsübertragung durch seine [**Richtlinie "Ausgehender OAuth 2.0-Tokenaustausch**](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-obo)" transparent auf. Diese Lösung fängt ausgehende Anforderungen bei jedem Hop in der Anrufkette ab und tauscht das eingehende Benutzertoken mit dem Identitätsanbieter gegen neue Anmeldeinformationen aus, die speziell für den nachgelagerten Service gelten. Die On-Behalf-Of-Richtlinie (OBO) unterstützt sowohl die Protokolle "OAuth 2.0 Token Exchange ([RFC 8693](https://datatracker.ietf.org/doc/html/rfc8693))" als auch "[Microsoft Entra ID On-Behalf-Of](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow)".

**Wichtiger architektonischer Vorteil**: Dieser gesamte Prozess wird von der [Flex Gateway-Ausgangsrichtlinie](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-obo) verarbeitet. Der Makler und die Agenten enthalten eine Authentifizierungslogik _von null_. Stattdessen konzentrieren sie sich ausschließlich auf Geschäftslogik, während die Gateway-Ebene die Identitätsübertragung erzwingt.

**Der Flow**:

1. Der Benutzer authentifiziert sich bei Okta und die Finport-Anwendung sendet eine Anforderung über Flex Gateway.
2. Der Makler erhält das validierte Benutzertoken und bestimmt, ob der Portfolio Serviceagent benötigt wird.
3. Die ausgehende OBO-Richtlinie von Flex Gateway tauscht das Benutzertoken mit dem Identitätsanbieter gegen ein Token aus, das für den Portfolio Serviceagenten gilt.
4. Der Portfolio Serviceagent erhält ein Token mit ordnungsgemäßem Umfang und ruft den Portfolio-MCP-Server auf.
5. Flex Gateway tauscht das Token erneut aus, diesmal mit dem Umfang für den MCP-Server.
6. Der Portfolio-MCP-Server gibt die spezifischen Portfoliodaten des Benutzers zurück.
7. Es ist ein vollständiger Prüfpfad vorhanden. Jeder Hop ist dem ursprünglichen Endbenutzer zuzuordnen.

**Warum dies wichtig ist**: Ohne OBO-Token-Austausch müssen Unternehmen zwischen der Weiterleitung des ursprünglichen Tokens, das gegen die geringsten Berechtigungen verstößt, oder der Verwendung von Serviceaccounts, bei denen die Gefahr besteht, dass die Benutzeridentität verloren geht, wählen. Durch das OBO-Muster wird dieser Kompromiss beseitigt, da die Identität des Benutzers bei jedem Hop beibehalten wird, jedes Token auf sein Ziel begrenzt wird und die Agenten selbst die Identitätsmechanik nicht kennen.

## Szenario 2 – Server-zu-Server (S2S): Wenn Benutzeridentität nicht benötigt wird

Nicht jeder nachgelagerte Service erfordert Benutzerkontext. Der Benutzer fragt den Finport-Agenten: _"Was sind die aktuellen Markttrends?"_ Im Gegensatz zur Portfolioanforderung in Szenario 1 sind Markttrenddaten öffentlich, wenn sie nicht je nach Benutzer variieren. Der nachgelagerte **Marktdatenagent** und **der Vermögenswertmarkt-MCP-Server** benötigen oder erwarten kein benutzerdefiniertes Token.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/user-identity-propogation/auth-context-propagation-2.png"/>

### Probleme

**Durch die Übernahme von Benutzertoken, wo sie nicht benötigt werden, wird die Angriffsfläche erweitert.**

Wenn der Finport-Agenten-Broker das Token des Benutzers mithilfe des [OBO-Musters](#szenario-1-übertragen-der-benutzeridentität-über-agenten) aus Szenario 1 an den Marktdatenagenten weiterleitet, funktioniert dies, wäre jedoch unnötig. Die Übernahme von Benutzertoken, wo sie nicht benötigt werden, erweitert die Angriffsfläche, schafft unnötige Abhängigkeiten vom Identitätsanbieter für Token-Austausche und verstößt gegen das Prinzip der geringsten Berechtigung. Der Marktdatenagent muss lediglich wissen, dass die Anforderung von einem autorisierten Service stammt und nicht, welcher _Benutzer_ danach fragt.

### Lösung

Die [Richtlinie "Ausgehende OAuth 2.0-Clientanmeldeinformationen](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth)" von Flex Gateway behandelt dies transparent. Anstatt das Token des Benutzers auszutauschen, fügt die Richtlinie die eigenen Serviceanmeldeinformationen des Maklers über eine Client-Anmeldeinformationsgewährung in die ausgehende Anforderung ein. Der nachgelagerte Marktdatenagent erhält ein ordnungsgemäß authentifiziertes Service Level Token, bei dem keine Benutzeridentität übernommen wird, da keine benötigt wird.

**Wichtiger architektonischer Vorteil**: Die Identitätsübertragungsstrategie ist nicht universell, sondern wird pro nachgelagerter Route basierend auf der Art der Daten und den Anforderungen des Zielservice bestimmt. Durch die ausgehenden Richtlinien von Flex Gateway kann dies pro Route konfiguriert werden. Derselbe Finportagent-Broker kann ohne Codeänderungen an OBO-Flows (in Szenario 1) und S2S-Flows teilnehmen. Die Richtlinienkonfiguration im Gateway für den Ausgang bestimmt, welches Muster für welchen nachgelagerten Aufruf gilt.

**Der Flow:**

1. Der Benutzer fragt den Finport-Agenten: _"Was sind die aktuellen Markttrends?"_
2. Der Makler bestimmt, dass der Marktdatenagent zum Erfüllen der Anforderung benötigt wird.
3. Die Richtlinie für ausgehende Client-Anmeldeinformationen von Flex Gateway ruft ein Servicelevel-Token mit den eigenen Anmeldeinformationen des Maklers ab (kein Benutzertoken wird ausgetauscht oder übernommen).
4. Der Marktdatenagent erhält eine ordnungsgemäß authentifizierte Serviceanforderung und ruft den Vermögenswertmarkt-MCP-Server auf.
5. Der Vermögenswertmarkt-MCP-Server gibt die öffentlichen Marktdaten zurück.
6. Es ist keine Benutzeridentität in der Kette vorhanden, da für diesen Datentyp keine benötigt wird.

**Warum dies wichtig ist**: Mit dem richtliniengesteuerten Framework von Flex Gateway können Architekten das optimale Identitätsmodell für jede Interaktion auswählen. Dadurch wird die schwierige Wahl zwischen universeller Benutzertoken-Übertragung – was die Overhead- und Sicherheitsrisiken erhöht – und globaler Serviceaccount-Nutzung, die den Benutzerkontext und die Compliance beeinträchtigt, gelöst.

## Szenario 3 – Überschreiten von Trust-Grenzen mithilfe der A2A-Authentifizierung in der Aufgabe

Das komplexeste Identitätsszenario tritt auf, wenn ein Agent mit einem System interagieren muss, das von einem völlig anderen IdP gesteuert wird, einem System, das das vorhandene Benutzertoken nicht erkennt.

**Das Szenario**: Der Finport-Benutzer bittet den Finport-Agenten, _5.000 EUR auf mein externes Sparkonto zu überweisen._ Diese Anforderung umfasst zwei unterschiedliche nachgelagerte Pfade:

1. Pfad '**Portfolio Serviceagent** (OBO)' zum Überprüfen der Bestände des Benutzers
2. Der Pfad **Transaktionsagent → Transaktions-MCP-Server → Bank des Benutzers** zum Ausführen der tatsächlichen Übertragung

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/user-identity-propogation/auth-context-propagation-3.png"/>

### Probleme

Der Transaktionsagent muss mit der Bank des Benutzers interagieren, die seinen eigenen Identitätsanbieter verwendet. Das Okta-Token des Benutzers aus Finport ist für das System der Bank bedeutungslos, da die Bank keine Trust Beziehung zum Identitätsanbieter von Finport hat. Weder das [OBO-Muster](#szenario-1-übertragen-der-benutzeridentität-über-agenten) (aus Szenario 1) noch das [S2S-Muster](#szenario-2--server-zu-server-s2s-wenn-benutzeridentität-nicht-benötigt-wird) (aus Szenario 2) können dies lösen. OBO tauscht Token innerhalb desselben Identitätsanbieters aus und S2S verwendet Serviceanmeldeinformationen, die keinerlei Benutzeridentität enthalten. Die Bank fordert den Benutzer auf, sich direkt mit seinen eigenen Bankanmeldeinformationen zu authentifizieren, möglicherweise einschließlich MFA.

### Lösung

Die [Richtlinie "Ausgehender A2A-Autorisierungscode](https://docs.mulesoft.com/gateway/latest/policies-outbound-a2a-intask-authorization-code) für Aufgaben" für Flex Gateway verwendet einen Mechanismus für die Abfrageantwort in der Agentenunterhaltung. Wenn beim Kontaktieren der Bank ein sekundäres Token fehlt, gibt die Richtlinie eine für die Authentifizierung erforderliche Abfrage zurück. Diese Herausforderung enthält alle erforderlichen Details wie Endpunkte, Umfänge und PKCE-Parameter, damit der Client einen OAuth 2.0-Flow beim Anbieter der Bank initiieren kann.

Die Finport-Anwendung zeigt dann die Anmeldung der Bank inline für die direkte Benutzerauthentifizierung an. Nach Abschluss gibt der Client das Token in der A2A-Anforderung zurück. Die Richtlinie extrahiert dieses Token für das System der Bank und entfernt es aus dem Nachrichtentext, um die Sicherheit zu gewährleisten.

**Wichtiger architektonischer Vorteil**: Die Gateway-Richtlinienebene orchestriert den gesamten domänenübergreifenden Authentifizierungsprozess und stellt sicher, dass weder der Makler noch die Agenten jemals mit Rohanmeldeinformationen interagieren oder Knowledge über den Identitätsanbieter der Bank benötigen. Mithilfe dieses Frameworks für Herausforderungsantworten behalten Benutzer die vollständige Kontrolle über: Sie erteilen ausdrückliche Zustimmung zur Authentifizierung bei externen Systemen, während das resultierende Token sicher über die Richtlinienebene übertragen wird.

**Der Flow**:

1. Der Benutzer bittet Finport, eine Übertragung zu initiieren. Die Anforderung fließt über den Makler.
2. Der Makler wird aufgefächert und verwendet das Portfolio (OBO) zum Überprüfen von Beteiligungen und die Transaktion (in Aufgabe) zum Ausführen der Übertragung.
3. Der Transaktionspfad löst eine für die Authentifizierung erforderliche Abfrage über die Richtlinie "In Aufgabe" im Flex Gateway aus.
4. Die Herausforderung wird zurück in die Finport-Anwendung übertragen, die dem Benutzer den Anmelde-Flow der Bank inline anzeigt.
5. Der Benutzer authentifiziert sich bei seiner Bank, einschließlich der MFA, falls erforderlich.
6. Das Banktoken ist in der nachfolgenden A2A-Anforderung enthalten. Die Richtlinie extrahiert sie, legt sie in der Autorisierungskopfzeile fest und leitet die Anforderung weiter.
7. Der Transaktions-MCP-Server empfängt die Anforderung mit dem Token der Bank und führt die Übertragung aus.

**Warum dies wichtig ist:** Die domänenübergreifende Identität ist eine große Herausforderung in Agentenarchitekturen. Ohne die Authentifizierung innerhalb der Aufgabe müssen Unternehmen entweder komplexe Trust Relationships zwischen jedem IdPin im Netzwerk vorab einrichten oder Benutzer bitten, einem Agenten Bankanmeldeinformationen bereitzustellen. Das Muster "In Aufgabe" löst dies, indem die direkte Benutzerauthentifizierung bei externen Anbietern zugelassen wird. Die Richtlinie verwaltet die Token-Mechanik und sorgt gleichzeitig dafür, dass Agenten von externen Identitätsdomänen getrennt bleiben.

## Gateway-erzwungene Identitätsübernahme

In allen drei Szenarien gilt ein einziges Architekturprinzip: **Die Identitätsübertragung wird auf Gateway-Ebene erzwungen, nicht innerhalb von Agenten oder Services**. Die Agenten und MCP-Server enthalten Nullauthentifizierungslogik. Ihre Rolle beschränkt sich auf die Verarbeitung authentifizierter Anforderungen und die Rückgabe von Ergebnissen, während die ausgehende Flex Gateway-Richtlinienebene alle identitätsbezogenen Vorgänge verwaltet.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/user-identity-propogation/auth-context-propagation-finport-broker.png"/>

Dies funktioniert, da die [ausgehenden Authentifizierungsrichtlinien](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory) von Flex Gateway den Datenverkehr an der richtigen Stelle abfangen: nachdem der Agent seine Weiterleitungsentscheidung getroffen hat, aber bevor die Anforderung den nachgelagerten Service erreicht. Die Richtlinie wandelt das Token um – unabhängig davon, ob es sich um einen [OBO-Austausch](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-obo), eine [Injektion von Clientanmeldeinformationen](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth) oder eine [Antwort auf eine](https://docs.mulesoft.com/gateway/latest/policies-outbound-a2a-intask-authorization-code) Herausforderung handelt – und leitet eine ordnungsgemäß authentifizierte Anforderung weiter. Der nachgelagerte Service kennt den Unterschied nie, daher muss sich der Agent nie darum kümmern. Die Authentifizierungslogik ist zentral im Gateway und nicht über Services verstreut. Die Backend-Services erfordern keine Codeänderungen und dieselbe Richtlinienkonfiguration kann über mehrere Routen hinweg wiederverwendet werden.

Dieser Ansatz ist ebenfalls protokollagnostisch. Da die Richtlinien auf HTTP-Ebene funktionieren, werden sie konsistent angewendet, unabhängig davon, ob der Agent über REST, MCP, A2A oder Webhooks kommuniziert. Wie im [Agent Fabric Deep Dive](https://architect.salesforce.com/docs/architect/de-de/fundamentals/guide/mulesoft-agent-fabric-deep-dive) dokumentiert, wird der gesamte A2A- und MCP-Datenverkehr über das Flex Gateway geleitet, um sicherzustellen, dass Richtlinien auf jeden Endpunkt angewendet werden, was bedeutet, dass die Identitätsübertragung unabhängig vom Kommunikationsprotokoll einheitlich erzwungen wird.

Drei zusammengesetzte Muster decken das gesamte Spektrum der Identitätsanforderungen in einer Agentenarchitektur ab:

| Muster                        | Police                                                                                                                              | Benutzeridentität        | Benutzerinteraktion                | Anwendungsfall                                                    |
| :----------------------------- | :---------------------------------------------------------------------------------------------------------------------------------- | :------------------- | :------------------------------ | :---------------------------------------------------------- |
| **Im Namen von (OBO)**         | [OAuth 2.0-Richtlinie für die Eingabe von OBO-Anmeldeinformationen](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-obo)                   | Beibehalten            | Keine (transparent)              | Benutzerspezifische Daten innerhalb derselben Trust Domäne             |
| **Server-zu-Server (S2S)**     | [Ausgehende OAuth 2.0-Client-Anmeldeinformationen](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory)                       | Nicht propagiert       | Keine                            | Öffentliche Daten, Vorgänge auf Systemebene                        |
| **Autorisierungscode für Aufgaben** | [Ausgehender A2A-Autorisierungscode für Aufgaben](https://docs.mulesoft.com/gateway/latest/policies-outbound-a2a-intask-authorization-code) | Primär + Sekundär | Erforderlich (Inline-Authentifizierung) | Domänenübergreifende Vorgänge mit mehreren Identitäten und hohem Risiko |

Diese Muster schließen sich nicht gegenseitig aus. Wie die Finport-Szenarien zeigen, kann ein einzelner Agentenmakler OBO für einen nachgelagerten Anruf, S2S für einen anderen und In-Task für einen dritten verwenden. Die Richtlinienkonfiguration für jede ausgehende Route bestimmt, welches Muster zutrifft. Es gibt keine Änderungen am Agentencode und keine Serviceänderungen, sondern nur Richtlinien.

## Identität des vertrauenswürdigen Agenten als Säule der Agentenführung

Die oben beschriebenen Gateway-erzwungenen Muster schützen einzelne Interaktionen, die Identitätsübertragung ist jedoch kein isoliertes Problem. Es ist eine grundlegende Ebene des umfassenderen MuleSoft Agent Fabric-Governance-Modells. Wie im [Agent Fabric Deep Dive](https://architect.salesforce.com/docs/architect/de-de/fundamentals/guide/mulesoft-agent-fabric-deep-dive) beschrieben, basiert Agent Fabric auf vier Säulen: [**Ermitteln, Orchestrieren, Verwalten und Beobachten**](https://architect.salesforce.com/docs/architect/de-de/fundamentals/guide/mulesoft-agent-fabric-deep-dive#agentengewebe-vier-säulen-zusammen) – und jede davon ist von einer zuverlässigen Identitätskette abhängig, damit sie effektiv funktioniert.

- **Entdecken**: Die [Agentenregistrierung](https://docs.mulesoft.com/general/learning-map-agent-fabric) katalogisiert Agenten und ihre Funktionen. Mithilfe von Agentenmetadaten, einschließlich Authentifizierungsanforderungen, können Makler nachvollziehen, welche Identitätsmuster die einzelnen Agenten erwarten.
- **Orchestrieren**: Der Agentenmakler koordiniert Workflows mit mehreren Agenten. Flex Gateway verarbeitet die Identitätstransformation bei jedem Hop transparent, sodass sich der Makler auf die Aufgabenaufschlüsselung und -weiterleitung konzentrieren kann.
- **Regieren**: Der gesamte A2A- und MCP-Datenverkehr wird über Flex Gateway weitergeleitet, selbst wenn das Zielsystem nicht sicher ist, um sicherzustellen, dass Richtlinien auf jeden Endpunkt angewendet werden. Richtlinien für die ausgehende Authentifizierung sind Teil der Governance-Ebene.
- **Beobachten**: Agent Visualizer bietet Echtzeit-Beobachtbarkeit durch eine dynamische, interaktive Karte von Agenteninteraktionen. Da die Benutzeridentität bei jedem Hop erhalten bleibt, bieten Verfolgungen und Protokolle benutzerattributierbare Überwachungsprotokolle im gesamten Agentennetzwerk.

Ohne die Übernahme vertrauenswürdiger Identitäten ist die Verwaltung unvollständig. Sie können Agenten katalogisieren und orchestrieren, jedoch nicht sicherstellen, dass sie innerhalb der Grenzen der Benutzerautorisierung handeln. Trusted Agent Identity schließt diese Lücke und stellt sicher, dass Sicherheit und Benutzerkontext für Agenten-Workflows zentral bleiben.

## Erste Schritte

Implementieren dieser Muster:

1. **Kennen Sie das Verzeichnis der ausgehenden Policen**. Überprüfen Sie den vollständigen Satz der für Flex Gateway verfügbaren [ausgehenden Authentifizierungsrichtlinien](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory).
2. **Beginnen Sie mit OBO**. Die [OAuth 2.0-Tokenaustauschrichtlinie](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-obo) erfüllt die häufigsten Anforderungen an die Identitätsübertragung: Beibehalten des Benutzerkontexts in allen Agenten-Hops.
3. **Hinzufügen von Aufgaben für domänenübergreifende Szenarien**: Wenn Ihr Agentennetzwerk Trust Grenzen überschreitet, bietet die [A2A In-Task Authorization Code-Richtlinie](https://docs.mulesoft.com/gateway/latest/policies-outbound-a2a-intask-authorization-code) den Mechanismus für die Abfrageantwort, um sekundäre Anmeldeinformationen vom Benutzer abzurufen.
4. **Agentengewebe nutzen**. Definieren Sie Ihr Agentennetzwerk in der [Agenten-Netzwerk-YAML](https://docs.mulesoft.com/anypoint-code-builder/af-project-files) mit Richtlinienkonfigurationen, die das Identitätsmodell pro Route angeben. Den Rest erledigt die Plattform.

## Verweise

- [Identitätsankündigung für vertrauenswürdige MuleSoft-Agenten](https://www.mulesoft.com/ai/trusted-agent-identity/announcement)
- [Delegierte Zugriffssteuerung in MuleSoft Agent Fabric](https://blogs.mulesoft.com/news/delegated-access-control-mulesoft-agent-fabric/)
- [Verzeichnis der ausgehenden Authentifizierungsrichtlinien](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory)
- [Richtlinie für ausgehenden OAuth 2.0-Tokenaustausch (OBO)](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-obo)
- [Richtlinie für ausgehenden A2A-Autorisierungscode in der Aufgabe](https://docs.mulesoft.com/gateway/latest/policies-outbound-a2a-intask-authorization-code)
- [Architektur des Agentenunternehmens mit MuleSoft](https://architect.salesforce.com/fundamentals/mulesoft-architecting-agentic-enterprise)
- [MuleSoft Agent Fabric Deep Dive (MuleSoft – Tieftauchen in Agentengewebe)](https://architect.salesforce.com/fundamentals/mulesoft-agent-fabric-deep-dive)
- [Dokumentation zu MuleSoft-Agentengeweben](https://docs.mulesoft.com/agent-fabric/)
- [RFC 8693 – OAuth 2.0-Tokenaustausch](https://datatracker.ietf.org/doc/html/rfc8693)

_Ausführliche Implementierungshinweise finden Sie im [Companion Implementation Guide](https://blogs.mulesoft.com/dev-guides/identity-propogation-mulesoft-agent-fabric/)._

## Über die Autoren

Nikhil Aggarwal ist Distinguished Engineer bei Salesforce, wo er die Architektur für MuleSoft und Salesforce Automation Clouds leitet. Nikhil verfügt über mehr als 18 Jahre Erfahrung in der Bereitstellung von Produkten im großen Stil und ist begeistert von skalierbarer Architektur, intuitiven Entwicklererfahrungen und dem Aufbau leistungsstarker Teams. Vor Salesforce leitete er mehrere Initiativen in Microsoft Power Platform, Dataverse und Office 365 vom Konzept bis zur Einführung. Seine Arbeit prägt weiterhin, wie moderne Unternehmen Systeme verbinden, Workflows automatisieren und Geschäftswerte im Zeitalter der AI-Ersten nutzen.

Akash Trivedi ist Director of Engineering bei Salesforce und verfügt über mehr als 18 Jahre Erfahrung in der Entwicklung skalierbarer, sicherer und leistungsstarker Unternehmenssysteme. Er arbeitet an der Schnittstelle von AI, Unternehmensarchitektur und Prozessintelligenz und konzentriert sich auf Cloud-native Plattformen und zuverlässige Lösungen, die skaliert funktionieren. Vor Salesforce war er als Ingenieur bei Microsoft tätig, wo er an Produkten wie Copilot, Dataverse und Power Platform mitwirkte.
