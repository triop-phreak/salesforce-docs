---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ff49dcd9778ff51bcec232ed3109b4be2979ead6adf5c3aa726ff5b200221ca
title: Concepts
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 419fc4ea6cd3579fb3dcf479a12f360658206563d5c26393f11b9b4c8eb5252d
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Concepts

In diesem Dokument werden einige der Tableau Resource Monitoring Tool Kernkonzepte kurz erläutert und einige häufig verwendete Begriffe definiert.

In dem Bestreben, uns an unserem Unternehmenswert der Gleichstellung auszurichten, haben wir nicht-inklusive Terminologie wo immer möglich geändert. Es kann jedoch sein, dass die Begriffe weiterhin in CLI-Befehlen und -Optionen sowie in anderen Instanzen vorkommen. Weitere Informationen finden Sie unter [Über Tableau-Hilfe](https://help.tableau.com/current/tableau/de-de/about-tableau-help.htm).

## Agent

Resource Monitoring Tool Der Agent wird als Hintergrunddienst auf jedem Ihrer Tableau Server ausgeführt. Er muss auf allen Knoten einer Tableau Server-Installation installiert sein, die Sie überwachen wollen.

Der Agent ist ein leichter Prozess, der die Tableau-Aktivität und die allgemeine Leistung des Servers überwacht, auf dem er installiert ist. Er meldet diese Details an den Resource Monitoring Tool\-Server zurück.

## Resource Monitoring Tool\-Server (RMT-Server)

Der Resource Monitoring Tool\-Server hostet die Webanwendung, mit der die Benutzer interagieren. Es übernimmt auch einen Großteil der Hintergrundverarbeitung, um die Daten der Agenten zu sammeln und zu überwachen. Wir verwenden den Begriff **RMT-Server**, um auf diese Komponente zu verweisen.

## Umgebung

_Umgebung_ ist der Begriff, mit dem ein einzelner Knoten der Tableau Server-Installation oder eines Tableau Server-Clusters bezeichnet wird. In der RMT-Server-Webschnittstelle wird jeder Knoten von Tableau Server als **Server** bezeichnet.

Resource Monitoring Tool kann mehrere Tableau Server-Installationen überwachen. Beispielsweise können Sie sowohl Produktions- als auch Staging Tableau Server einsetzen. In Resource Monitoring Tool können Sie zwei Umgebungen erstellen (_Produktion_ und _Staging_) und beide Tableau Server-Cluster überwachen.

## Umgebungszustand

Der _Umgebungszustand_ zeigt den Zustand der aktuellen Tableau-Umgebung an. Der Status wird durch die Anzahl und Art der Ereignisse sowie den Status der verschiedenen Prozesse von Tableau bestimmt. In den folgenden Abschnitten wird beschrieben, was jeder Status unter diesen Begriffen bedeutet.

#### OK

![Erfolgssymbol.](/tableau/next/de-de/server-linux/de-de/Img/rmt-env-status-ok.png)

Heute sind keine Warnungen oder kritische Vorfälle aufgetreten, und es gibt derzeit keine fehlerhaften Prozesse.

#### Warnung

![Warnsymbol.](/tableau/next/de-de/server-linux/de-de/Img/rmt-env-status-warning.png)

Die Umgebung befindet sich im Zustand **Warnung** , wenn eine der folgenden Bedingungen erfüllt ist:

- Mindestens ein Warnungsereignis ist heute aufgetreten.
- Ein Prozess ist **nicht lizenziert**.
- Ein Prozess ist **offline**.

#### Kritisch

![Kein Symbol.](/tableau/next/de-de/server-linux/de-de/Img/rmt-env-status-critical.png)

Die Umgebung befindet sich in einem **kritischen** Zustand, wenn eine der folgenden Bedingungen erfüllt ist:

- Mindestens ein kritisches Ereignis ist heute aufgetreten.
- Das primäre Gateway ist **offline**.
- Alle Instanzen eines Prozesses sind **nicht lizenziert**.
- Alle Instanzen eines Prozesses sind **offline**.

## Server

_Server_ ist der Begriff, der verwendet wird, um sich auf jeden Knoten in der Tableau Server-Installation zu beziehen. Jeder Computer, auf dem Sie den Resource Monitoring Tool Agenten installieren, gilt als _Server_.