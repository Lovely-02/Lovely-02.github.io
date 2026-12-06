import features from './features'

const sidebar = {
	'/help': [
		{
			text: '索引页',
			items: [
				{ text: '使用帮助', link: '/help/help' },
				{ text: '搭建教程', link: '/build/build' }
			]
		},
		{
			text: '功能',
			items: features
		},
		{ text: '关于', link: '/other/main/' },
		{ text: '投喂', link: '/other/投喂/' },
		{ text: '联系', link: '/other/联系/' }
	],
	'/build': [
		{
			text: '索引页',
			items: [
				{ text: '使用帮助', link: '/help/help' },
				{ text: '搭建教程', link: '/build/build' }
			]
		},
		{
			text: '教程',
			items: [
				{
					text: '🤖部署',
					link: '/build/Bot/main/',
					items: [
						{ text: 'Yunzai', link: '/build/Bot/Yunzai/' },
						{ text: 'zhenxun', link: '/build/Bot/zhenxun/' },
						{ text: 'NoneBot2', link: '/build/Bot/NoneBot2/' },
						{ text: 'QQ', link: '/build/Bot/QQ/' }
					]
				},
				{
					text: '🛠️部署',
					link: '/build/tool/main/',
					items: [
						{ text: 'Python', link: '/build/tool/Python/' },
						{ text: 'Docker', link: '/build/tool/Docker/' }
					]
				}
			]
		},
		{ text: '关于', link: '/other/main/' },
		{ text: '投喂', link: '/other/投喂/' },
		{ text: '联系', link: '/other/联系/' }
	],
	'/': [
		{
			text: '索引页',
			items: [
				{ text: '使用帮助', link: '/help/help' },
				{ text: '搭建教程', link: '/build/build' }
			]
		},
		{ text: '关于', link: '/other/main/' },
		{ text: '投喂', link: '/other/投喂/' },
		{ text: '联系', link: '/other/联系/' }
	]
}
export default sidebar
