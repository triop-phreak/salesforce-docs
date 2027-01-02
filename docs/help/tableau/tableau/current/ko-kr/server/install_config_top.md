---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 868ed4479a0df0abc7305959d70724ee0ea5c2e99dba5dfe4b3261ebfa2ad340
title: Tableau Server 설치 및 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/ko-kr/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67e05b8c2153830607830979ff9775bd7f29c2fba6c07da76148f808deebd943
description: Install and configure Tableau Server, including the initial node setup.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 설치 및 구성

이 페이지의 맨 아래에 참조된 항목에서는 Tableau Server를 설치하고 구성하는 단계에 대해 설명합니다. 분산 배포(클러스터)를 설치하는 경우 이 항목의 단계를 사용하여 초기 노드를 설치합니다. 그런 다음 추가 노드를 설치하려면 [분산 및 고가용성 Tableau Server 설치](https://help.tableau.com/current/server/ko-kr/distrib_ha.htm)을 참조하십시오.

설치를 실행한 후에는 라이선스를 활성화하고, Tableau Server를 등록하고, 인증을 포함한 다양한 설정을 구성하여 설치를 계속해야 합니다.

## 설치하거나 업그레이드하려는 대상 버전은 무엇입니까?

Windows 기반 Tableau Server 버전 2019.4.0부터, Tableau Server 설치 및 업그레이드에 새로운 설치 프로그램이 사용됩니다. 설치 또는 업그레이드하려는 **대상** 버전이 2019.3.x 이하인 경우 2019.3 서버 도움말의 지침을 참조하십시오.

## 기타 설치 방법

Tableau Server를 설치할 때 사용할 수 있는 다른 몇 가지 방법이 있습니다.

- 프로덕션 환경이 아닌 환경에서 Tableau Server를 설치하는 빠른 시작 절차는 [빠른 설치 시작](https://help.tableau.com/current/server/ko-kr/jumpstart.htm)을 참조하십시오.
- 이 설치 섹션에 포함된 항목에서는 Windows에서 대화형 설치 프로그램을 사용하여 Tableau Server를 설치하는 방법에 대해 설명합니다. 명령줄을 사용하여 Tableau Server를 설치하려는 경우 [자동화된 Tableau Server 설치](https://help.tableau.com/current/server/ko-kr/automated_install_windows.htm)를 참조하십시오.
- 인터넷에 연결할 수 없는 환경에서 Tableau Server를 설치하는 경우 [연결되지 않은 환경(Air-Gapped 환경)에서 Tableau Server 설치](https://help.tableau.com/current/server/ko-kr/install_air_gapped.htm)를 참조하십시오.
- 다양한 클라우드 플랫폼에도 Tableau Server를 설치할 수 있습니다. [공용 클라우드 서비스에 Tableau Server 자체 호스트](https://help.tableau.com/current/server/ko-kr/ts_tableau_server_cloud_overview.htm)를 참조하십시오.

## 서버 배포 계획의 유효성 검사

조직에서 새 Tableau Server 배포를 설치하기 전에 선택하는 옵션을 신중하게 평가하십시오. 대부분의 조직에서는 Tableau Cloud을 통해 자체 호스트형 Tableau Server를 사용하는 경우와 비교하여 더 높은 안정성, 성능 및 비용 효율성의 분석 솔루션을 사용할 수 있습니다. 조직에서 Tableau Cloud을 사용하는 것이 좋은지 여부에 대한 자세한 내용은 [분석 솔루션을 클라우드로 이동해야 합니까?(영문)](https://www.tableau.com/ko-kr/blog/should-i-move-my-analytics-cloud) 블로그 게시물을 참조하십시오.

이미 Tableau Server를 실행 중이며 Tableau Cloud로 마이그레이션하려 합니까? [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)를 참조하십시오.

## 시작하기 전에

Tableau Server를 설치하려면 하드웨어 요구 사항을 충족하는 컴퓨터가 있어야 합니다. 컴퓨터가 최소 요구 사항을 충족하지만 권장되는 최소 요구 사항을 충족하지 않는 경우 정보 메시지가 나타납니다. 이 경우 컴퓨터 하드웨어는 Tableau의 평가판 설치를 처리할 수 있지만 프로덕션 환경에는 적합하지 않습니다. 자세한 내용은 [설치 전 수행할 작업...](https://help.tableau.com/current/server/ko-kr/requ.htm)을 참조하십시오.

## 설치 단계

다음 단계는 Tableau Server를 단일 컴퓨터에 설치하는 방법을 설명합니다. 단계를 사용하여 단일 서버 배포에 Tableau Server를 설치합니다. 단계를 사용하여 다중 노드 Tableau Server 배포에 초기 노드를 설치합니다. 단계를 순서대로 실행합니다.

1. [TSM 설치](https://help.tableau.com/current/server/ko-kr/setup.htm)
2. [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server/ko-kr/activate.htm)
3. [초기 노드 설정 구성](https://help.tableau.com/current/server/ko-kr/config_general.htm)
4. [관리자 계정 추가](https://help.tableau.com/current/server/ko-kr/startup.htm)

## 이 섹션의 다른 문서