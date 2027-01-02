---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c914d2c106a6ddf62278e3c6429c43271b32635823ef8b9289d5853774175f0
title: 최소 하드웨어 요구 사항/권장 사항 - Resource Monitoring Tool
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f2650d7555cb5e78352baf36d16ffa00a3719c14eb85ca40ab815186f35fc82
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool의 최소 하드웨어 요구 사항 및 권장 사항

Tableau Resource Monitoring Tool는 Tableau Server 설치에서 수집된 모니터링 데이터에 대한 처리, 집계, 저장 및 웹 인터페이스를 모두 처리합니다.

## RMT 서버 최소 하드웨어 권장 사항

프로덕션 환경에서 사용하는 경우 Resource Monitoring Tool을 설치하는 컴퓨터는 아래 하드웨어 권장 사항을 충족하거나 초과해야 합니다.

- 8개 물리적 CPU 코어(16개 vCPU)
- CPU는 SSE4.2 및 POPCNT 명령 집합을 지원해야 합니다.
- 64GB RAM
- RMT 서버를 위한 디스크 공간 500GB
- SSD 드라이브 또는 유사한 성능

위에 명시된 최소 하드웨어와 일치하는 RMT 서버 설치에서 Resource Monitoring Tool는 시간당 최대 10,000개의 뷰를 처리하는 Tableau Server 배포에 대한 성능 보고를 제공할 수 있습니다.

시간당 뷰 로드 수가 더 많거나 백그라운드 작업 수가 매우 많은 배포의 경우 데이터 지연이 발생할 수 있습니다. 이러한 경우 하드웨어를 업그레이드해야 할 수 있습니다.  

## Resource Monitoring Tool 에이전트 - 리소스 사용률

Resource Monitoring Tool 에이전트는 운영 체제 및 Tableau Server 프로세스와 로그 파일을 모니터링하고 실시간에 가까운 처리를 위해 성능 메트릭과 Tableau 로그 데이터를 Resource Monitoring Tool로 전송합니다. 에이전트는 Tableau Server를 실행하는 모든 컴퓨터에 설치해야 합니다.

[Tableau Server의 최소 하드웨어 요구 사항 및 권장 사항](https://help.tableau.com/current/server-linux/ko-kr/server_hardware_min.htm#minimum-hardware-requirements-for-installation)과 일치하는 Tableau Server 설치에서는 다음을 예상할 수 있습니다.

- 일반적으로 에이전트는 평균 0~5%의 CPU를 사용하며 이를 초과하는 스파이크는 드물게 발생합니다. 성능 목표는 10% 이하의 평균 CPU 사용률입니다.
- 에이전트는 일반적으로 200MB 이하의 RAM을 사용하면 Tableau Server 작업이 많은 기간 동안 드물게 스파이크가 발생합니다.
- 에이전트가 설치된 컴퓨터에는 최소 10GB의 여유 디스크 공간이 있는 것이 좋습니다.

## 클라우드 환경에 설치

Resource Monitoring Tool은 Tableau Server용으로 사용할 수 있는 모든 클라우드 환경의 가상 컴퓨터에 설치할 수 있습니다. RMT 서버가 설치되는 가상 컴퓨터는 [위에서 설명한 것](#RMT)과 동일한 최소 하드웨어 요구 사항을 충족해야 합니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 설치하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하는 컴퓨터의 관리자
- Tableau Server 관리자
- Resource Monitoring Tool 관리자