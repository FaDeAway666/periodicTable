export const formatData = (data: Record<string, any>[]) => {
  const result: Record<string, any[]> = {}
  for (const item of data) {
    let key = item.ypos;
    if (item.number === 57 || item.number === 89) {
      key = item.wypos;
    }
    if (key === 8) continue;
    if (!result[key]) {
      result[key] = [item]
    } else {
      result[key].push(item)
    }
  }

  return result;
}

export const formatCategory = (category: string) => {
  return category.replace(/unknown,\sprobably|unknown, predicted\sto\sbe|\s/g, '')
}