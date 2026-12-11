package com.margelo.nitro.sketchcanvas

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip

@Keep
@DoNotStrip
class HybridSketchCanvasConstants : HybridSketchCanvasConstantsSpec() {
  override val mainBundlePath: String = ""
  override val documentDirectory: String = ""
  override val libraryDirectory: String = ""
  override val cachesDirectory: String = ""

  companion object : HybridSketchCanvasConstantsSpec.Companion {
    override fun constructor(): HybridSketchCanvasConstants = HybridSketchCanvasConstants()
  }
}
