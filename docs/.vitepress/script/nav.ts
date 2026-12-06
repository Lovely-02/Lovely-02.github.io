import features from './features'

const nav = [
	{ text: '主页', link: '/' },
	{ text: '使用帮助', link: '/help/help' },
	{ text: '搭建教程', link: '/build/build' },
	{
		text: '功能',
		items: features.map(({ text, items }) => ({ text, items }))
	},
	{
		text: '其他',
		items: [
			{
				text: '关于',
				items: [{ text: 'ZeroTwo', link: '/other/main' }]
			},
			{
				text: '其他',
				items: [
					{ text: '投喂', link: '/other/投喂' },
					{ text: '联系', link: '/other/联系' }
				]
			}
		]
	}
]

export default nav
