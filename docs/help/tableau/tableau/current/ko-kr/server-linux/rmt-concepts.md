---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c4c2c1b90f569a9c03673b22558356ec4cf08a436594906709833a739dd5a9d
title: 개념
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7af892741940e4c236589b0ed5473b54ea91da9be73f667a41c8f07112a81897
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 개념

이 문서는 Tableau Resource Monitoring Tool의 일부 핵심 개념을 간략히 설명하고 자주 등장하는 몇 가지 용어를 정의합니다.

회사 가치인 평등에 맞추려는 노력의 일환으로 가능한 경우 비포용적인 용어를 변경했습니다. 그러나 CLI 명령 및 옵션과 기타 인스턴스에는 계속해서 이러한 용어가 표시될 수 있습니다. 자세한 내용은 [Tableau 도움말 정보](https://help.tableau.com/current/tableau/ko-kr/about-tableau-help.htm)를 참조하십시오.

## 에이전트

Resource Monitoring Tool 에이전트는 각 Tableau Server에서 백그라운드 서비스로 실행됩니다. 에이전트는 모니터링하려는 Tableau Server 설치의 모든 노드에 설치되어야 합니다.

에이전트는 Tableau 작업과 Tableau가 설치된 서버의 일반 성능을 모니터링하는 경량의 프로세스입니다. 에이전트는 이러한 세부 정보를 Resource Monitoring Tool 서버로 다시 보고합니다.

## Resource Monitoring Tool 서버(RMT 서버)

Resource Monitoring Tool 서버는 사용자가 상호 작용하는 웹 응용 프로그램을 호스팅합니다. 또한 에이전트에서 데이터를 수집하고 모니터링하는 많은 백그라운드 처리를 수행합니다. 이 구성 요소를 **RMT 서버**라고 합니다.

## 환경

_환경_은 단일 노드 Tableau Server 설치 또는 Tableau Server 클러스터를 나타내는 용어입니다. RMT 서버 웹 인터페이스에서 Tableau Server의 각 노드를 **서버**라고 합니다.

Resource Monitoring Tool는 여러 Tableau Server 설치를 모니터링할 수 있습니다. 예를 들어 프로덕션 Tableau Server와 준비 Tableau Server를 모두 유지할 수 있습니다. Resource Monitoring Tool에서 두 환경(_프로덕션_ 및 _준비_)을 만들고 이러한 Tableau Server 클러스터를 모두 모니터링할 수 있습니다.

## 환경 상태

_환경 상태_는 현재 Tableau 환경의 상태를 나타냅니다. 상태는 다양한 Tableau 프로세스의 인시던트 수 및 유형과 상태에 따라 결정됩니다. 다음 섹션에는 이러한 측면에서 각 상태의 의미가 설명되어 있습니다.

#### 정상

![성공 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-env-status-ok.png)

오늘 발생한 경고 또는 중요 인시던트가 없으며 현재 실패한 프로세스가 없습니다.

#### 경고

![경고 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-env-status-warning.png)

다음이 충족되는 경우 환경은 **경고** 상태가 됩니다.

- 하나 이상의 경고 인시던트가 오늘 발생했습니다.
- 프로세스가 **라이선스가 없는 상태**입니다.
- 프로세스가 **오프라인**입니다.

#### 중요

![없음 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-env-status-critical.png)

다음이 충족되는 경우 환경은 **중요** 상태가 됩니다.

- 하나 이상의 중요 인시던트가 오늘 발생했습니다.
- 주 게이트웨이가 **오프라인**입니다.
- 프로세스의 모든 인스턴스가 **라이선스가 없는 상태**입니다.
- 프로세스의 모든 인스턴스가 **오프라인**입니다.

## 서버

_서버_는 Tableau Server 설치의 각 노드를 나타내는 데 사용되는 용어입니다. Resource Monitoring Tool 에이전트가 설치되는 모든 컴퓨터는 _서버_로 간주됩니다.