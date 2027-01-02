---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7071c5847fae9fb29c09d8e0f21998946c4302232d1968bd116debbafa2faed
title: Festlegen des Zugriffs auf Inhalte durch Webbearbeitung, Speichern und Herunterladen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/web_author_who.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/web_author_who.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 759a46981832641f514feec7a7cd5c02dcec9994c11c57a1074cf68b0951b493
description: Control whether users can edit, save, and download content on a Tableau site with permissions and site roles.
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen des Zugriffs auf Inhalte durch Webbearbeitung, Speichern und Herunterladen

Wenn sie die Weberstellungsfunktion für Ihre Site aktivieren, können Sie präziser konfigurieren, welche Benutzer auf der Site auf diese Funktion zugreifen können.Indem Sie Site-Rollen und Berechtigungsregeln auf Inhaltsebene verwenden, können Sie die Funktionalitäten zur Webbearbeitung, zum Speichern oder zum Herunterladen für Projekte, Arbeitsmappen und Datenquellen erteilen oder verweigern.

**Hinweis:** In diesem Dokument wird versucht, den Begriff _Webbearbeitung_ für die Angabe des Namens der Funktion in den Berechtigungsregeln zu verwenden. Demgegenüber soll der Begriff _Webdokumenterstellung_ in diesem Dokument auf die allgemeine Funktion der Erstellung und Änderung von Arbeitsmappen auf dem Server verweisen.Diese zwei Begriffe werden jedoch ggf. an anderer Stelle synonym verwendet.

## Warum Benutzer direkt auf der Site arbeiten können sollen

Als Administrator stehen Sie dem Gedanken, Benutzern scheinbar wahllos das Befüllen einer Site mit Inhalt zu erlauben, vermutlich erst einmal skeptisch gegenüber. Mit nur wenigen Steuerelementen können Sie jedoch einschränken, wo solche Benutzerinteraktionen möglich sind, und gleichzeitig nutzen Sie die Vorteile, die eine zentrale Inhaltsverwaltung für Sie und die Benutzer mit sich bringt.

### Vor- und Nachteile der Webdokumenterstellung

Für Publisher und Geschäftsanwender gibt es u. a. die folgenden Vorteile in Bezug auf die Webdokumenterstellung:

- Teams aus Analysten können über einen zentralen Speicherort zusammenarbeiten, an dem der Inhalt bereitgestellt wird.
- Benutzer, die nicht über Tableau Desktop verfügen, haben die Möglichkeit, eine Verbindung mit Datenquellen herzustellen und Arbeitsmappen zu erstellen.
- Benutzer können auch dann auf Inhalte zugreifen, wenn sie nicht an ihrem Tableau Desktop\-Computer arbeiten oder keine VPN-Verbindung haben – unabhängig davon, ob es sich bei dem Endgerät um einen Computer oder ein mobiles Gerät handelt.
- Es kann einen Rahmen für die Gewährleistung von Konsistenz zwischen den Tableau-Berichten bieten. (Wenn auf der Site Vorlagenarbeitsmappen zur Verfügung stehen, können Analysten neue Arbeitsmappen herunterladen oder erstellen, in denen Datenverbindungen bereits bestehen und die bereits über das richtige Branding und die entsprechende Formatierung verfügen.)

Für Administratoren ergeben sich die folgenden Vorteile:

- Es müssen insgesamt weniger Tableau Desktop\-Bereitstellungen verwaltet und unterstützt werden.
- Datenbanktreiber müssen auf weniger Computern installiert werden.
- Es bietet sich die Möglichkeit, Inhalte zu steuern.
- Es kann genauer überwacht werden, was die Benutzer mit Tableau machen.

Im Folgenden finden Sie einige Nachteile der Webbearbeitung:

- Die Webbearbeitungsfunktionen sind für Analysten nicht so umfangreich wie die vergleichbaren Funktionen in Tableau Desktop (es wird jedoch daran gearbeitet, diese Unterschiede auszugleichen).
- Für Administratoren geht eine steigende Anzahl von Benutzern, die auf dem Server arbeiten, mit dem Erfordernis von Systemupgrades einher.
- Ohne Veröffentlichungsrichtlinien wird von einer Inhaltswucherung auf der Site ausgegangen.  
    Dies kann die Personen verwirren, die sich auf veröffentlichte Tableau-Dashboards und -Datenquellen verlassen, die Serverleistung und Datenqualität verschlechtern und sich potenziell auf die Datensicherheit auswirken.

## Verwalten von Berechtigungen, um Benutzer beim Eingrenzen von Inhalt zu unterstützen

Um Benutzer dabei zu unterstützen, dass der Inhalt auf der Site nicht überhand nimmt, greifen viele Tableau-Administratoren auf Projekte zurück, über die sie verschiedene Zugriffsberechtigungsebenen für Inhalt festlegen können.So kann beispielsweise ein Projekt so konfiguriert werden, dass alle Benutzer Arbeitsmappen bearbeiten und speichern können; in einem anderen hingegen kann nur Herausgebern die Möglichkeit eingeräumt werden, neue Inhalte zu speichern.

Folgende Ressourcen bieten Ihnen Informationen zu diesem Thema:

- [Konfigurieren von Projekten, Gruppen und Berechtigungen für den verwalteten Self-Service](https://help.tableau.com/current/server-linux/de-de/projects_data_gov.htm)
- [Governed Self-Service at Scale](https://www.tableau.com/de-de/learn/whitepapers/governed-self-service-analytics-scale "Anzeigen eines Whitepapers, auf dem eine gesteuerte Self-Service-Serverumgebung beschrieben wird"), ein Tableau-Whitepaper von Rupali Jain.  
    Damit Sie die PDF-Datei anzeigen können, müssen Sie unter Umständen Ihre Tableau-Anmeldeinformationen für die Website angeben.Hierbei handelt es sich um die Anmeldeinformationen, die Sie in Community-Foren oder zum Einreichen von Fällen an den Support nutzen.

## Koordinieren Sie die Funktionalitäten zum Bearbeiten und Speichern über Site-Rollen für die entsprechenden Zugriffsstufen.

Um Arbeitsmappen bearbeiten, speichern und herunterladen zu können, müssen Benutzer über eine Site-Rolle verfügen, die diese Handlungen zulassen, sowie die Funktionalitäten – in den Berechtigungsregeln festgelegt – über die der Zugriff zur Bearbeitung erteilt oder verweigert wird.

### Site-Rollen-Zugriff

- Wenn die erforderlichen Berechtigungen auf Inhaltsebene festgelegt sind, können Sie über die Site-spezifische Rolle Creator oder Explorer (Kann veröffentlichen) sowohl die Aktion Speichern (Überschreiben) als auch Speichern unter/Herunterladen ausführen.
    
    Beachten Sie, dass **Datei > Speichern** nur für den Besitzer der Arbeitsmappe verfügbar ist. Wenn die Berechtigungsfunktion **Speichern** auf Projekt- und Arbeitsmappenebene gewährt wurde, kann ein Benutzer ohne Besitzer die vorhandene Arbeitsmappe in der Weberstellung überschreiben, indem er **Datie > Speichern unter** auswählt und denselben Arbeitsmappennamen verwendet. Dadurch werden die vorhandenen Inhalte überschrieben und sie werden Besitzer und erhalten vollen Zugang auf die Inhalte.
- Der Explorer\-Websiterolle können die Funktionen **Webbearbeitung** und **Speichern-Als-/Download** gewährt werden, sie können jedoch nicht speichern (weder überschreiben vorhandener noch speichern von Änderungen in eine neue Arbeitsmappe).

Weitere Informationen finden Sie unter [Webbearbeitung und Webdokumentenerstellung](https://help.tableau.com/current/server-linux/de-de/permissions.htm#webauthor).