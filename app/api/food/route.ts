import { NextResponse } from "next/server"

const KEYWORDS = [
    "Pizza",
    "Burger",
    "Pasta",
    "Salad",
    "Sushi",
]

export async function GET() {
  const tokenRes = await fetch("/api/food/token")
  const tokenData = await tokenRes.json()
  const token = tokenData.access_token

  const keyword = KEYWORDS[Math.floor(Math.random() * KEYWORDS.length)]

  const foodRes = await fetch(
    `https://platform.fatsecret.com/rest/server.api?method=foods.search&search_expression=${keyword}&format=json`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const foodsData = await foodRes.json()
  const foods = foodsData?.foods?.food || []

  return NextResponse.json({
    keyword,
    foods,
  })
}
