---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9300783619d0e3dc670dd67e2377331fa68bcc626737a2fd357e3241491a116
title: Tableau Mobile의 딥 링크 제어
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53364eef527b1f874631a63618f95b54a4a8d3e926e0b98eb6c21f8634976231
description: 딥 링크를 사용하도록 설정한 경우 뷰 및 메트릭에 대한 링크가 Tableau Mobile에서 열립니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Mobile의 딥 링크 제어

딥 링크를 사용하도록 설정한 경우 뷰 및 메트릭에 대한 링크가 Tableau Mobile에서 열립니다. 사용자가 이러한 유형의 콘텐츠에 대한 링크를 선택하면 링크가 앱에서 직접 열리거나 웹 브라우저에서 열린 다음 자동으로 앱으로 리디렉션됩니다.

참고로, Tableau Mobile에서 뷰(개별 대시보드 또는 통합 문서 내 시트)에 대한 링크가 열려 있는 동안에는 전체 통합 문서 또는 프로젝트에 대한 링크가 앱에서 열리지 않습니다. Tableau에서 사용되는 콘텐츠 유형에 대한 개요는 [Tableau 사이트 둘러보기](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm)를 참조하십시오.

## Tableau Mobile에서 딥 링크 사용 안 함

기본적으로 딥 링크는 사용하도록 설정됩니다. 딥 링크를 사용하지 않도록 설정하면 링크가 Tableau Mobile 대신 웹 브라우저에서 열립니다.

팁 링크를 사용하지 않도록 설정하려면 Tableau 서비스 관리자의 명령줄 인터페이스에서 다음을 입력합니다.

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

자세한 내용은 [TSM configuration set 옵션](https://help.tableau.com/current/server/ko-kr/cli_configuration-set_tsm.htm#mobile_link)을 참조하십시오.

## 딥 링크 동작의 차이

사용자가 Tableau Mobile에서 뷰 또는 메트릭으로 연결되는 링크를 열 경우 동작은 다음의 영향을 받습니다.

- 연결되는 Tableau의 버전
- 사용된 휴대기기의 유형
- 링크 원본:

- 브라우저의 주소 표시줄에서 복사됩니다.  
    또는
- 구독, 알림 또는 공유 대화 상자를 통해 생성됩니다. 이러한 기능에 대한 자세한 내용은 [뷰 또는 통합 문서에 대한 구독 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/subscribe_user.htm), [데이터 기반 알림 보내기](https://help.tableau.com/current/pro/desktop/ko-kr/data_alerts.htm) 또는 [웹 콘텐츠 공유](https://help.tableau.com/current/pro/desktop/ko-kr/shareworkbooks.htm)를 참조하십시오.

**참고:** 뷰 및 메트릭 이외의 콘텐츠로 연결되는 링크는 Tableau Mobile이 아니라 브라우저에서 열립니다.

<table class="table--plain"><thead><tr><th>Tableau 버전</th><th>기기</th><th>동작</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>구독이나 알림으로 전송된 뷰 링크, 또는 공유 대화 상자에서 복사되거나 전송된 링크는 앱에서 직접 열립니다.<p>주소 표시줄에서 복사된 뷰에 대한 링크는 브라우저에서 열린 다음 앱으로 리디렉션됩니다.</p><p>모든 출처에서 발생한 메트릭에 대한 링크는 앱에서 열립니다.</p></td></tr><tr><td>iOS</td><td>구독, 알림 또는 공유에서 발생한 링크는 앱에서 직접 열립니다.<p>주소 표시줄에서 복사된 링크는 iOS 13 이상의 경우 앱에서 직접 열립니다. iOS 12 이하인 경우 링크는 브라우저에서 열린 다음 앱으로 리디렉션됩니다.</p></td></tr><tr><td>Tableau Server</td><td>Android 및 iOS</td><td>구독, 알림 또는 공유에서 발생한 링크와 주소 표시줄에서 복사된 링크 모두 브라우저에서 열린 다음 앱으로 리디렉션됩니다.</td></tr></tbody></table>