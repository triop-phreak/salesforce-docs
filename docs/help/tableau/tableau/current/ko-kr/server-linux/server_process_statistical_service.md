---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55e9cfb71432733ab35217041fcc453941038576e731c8906a6b2d8fe8519272
title: Tableau 통계 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d9423bdbd9ca4c966fbd8c26a7b36762cfab0b330469ce1f6e5e31947a99acb
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 통계 서비스

Tableau 통계 서비스는 Tableau Server의 데이터 설명 및 예측 모델링 함수를 위한 통계 엔진을 관리합니다. 이 서비스는 Tableau Server 2022.1 ~ 2023.1.x에서 사용할 수 있습니다.

**참고:** 통계 서비스는 버전 2023.3.0에서 사용 중지되었으며 더 이상 상태 페이지 또는 tsm status 명령 출력에 표시되지 않습니다.

## 서버 구성

Tableau 통계 서비스는 VizQL이 설치된 모든 노드에 자동으로 설치됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Tableau Statistical Service 프로세스의 상태는 상태 페이지에 표시되며 TSM CLI를 사용하여 액세스하고 볼 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## Tableau 통계 서비스가 실패하는 경우의 영향

Tableau 통계 서비스의 작동이 중지되는 경우 데이터 설명을 사용할 수 없게 되고 예측 함수 MODEL\_PERCENTILE 및 MODEL\_QUANTILE을 사용한 계산이 포함된 뷰가 렌더링되지 않습니다.

## 성능

Tableau Server에서 데이터 설명 또는 예측 모델링 함수의 사용이 증가한 경우 VizQL을 실행하는 노드에 Tableau 통계 서비스의 추가 인스턴스를 설치하는 것이 좋을 수 있습니다. Tableau Server 노드의 토폴로지 구성에 대한 자세한 내용은 [노드 구성](https://help.tableau.com/current/server-linux/ko-kr/config_nodes.htm)을 참조하십시오.

## 로그 파일

통계 서비스에서는 두 가지 로그 파일 집합을 만듭니다.

- `control_statsservice*.log`: 이러한 로그에는 서비스 시작 및 사용과 관련된 정보가 포함됩니다.
- `stdout_statsservice_*.log`: 이러한 로그에는 상태 및 오류에 대한 정보가 포함됩니다.

자세한 내용은 [Tableau Server 로그 및 로그 파일 위치](https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm)를 참조하십시오.