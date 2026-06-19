export default defineAppConfig({
  pages: [
    'pages/risk-list/index',
    'pages/scripts/index',
    'pages/event-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#165dff',
    navigationBarTitleText: '消保声誉风险监测',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#86909c',
    selectedColor: '#165dff',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/risk-list/index',
        text: '风险列表'
      },
      {
        pagePath: 'pages/scripts/index',
        text: '话术中心'
      }
    ]
  }
})
