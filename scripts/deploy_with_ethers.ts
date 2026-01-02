import { deploy } from './ethers-lib'

(async () => {
  try {
    const result = await deploy('CommodSilverToken', [])
    console.log(`address: ${result.address}`)
  } catch (e) {
    console.log(e.message)
  }
})()